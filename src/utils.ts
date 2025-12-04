import * as vscode from 'vscode';
import * as path from 'node:path';
import * as os from 'os';

export async function resolveVariable(command: string): Promise<string> {
  if (!command.includes('${')) return command;

  let result = command;
  const editor = vscode.window.activeTextEditor;
  const doc = editor?.document;
  const filePath = doc?.uri.fsPath || '';
  const fileName = doc?.fileName || '';

  const relevantWorkspaceFolder = editor
    ? vscode.workspace.getWorkspaceFolder(editor.document.uri) ??
      vscode.workspace.workspaceFolders?.[0]
    : vscode.workspace.workspaceFolders?.[0];

  // Path of the user's home folder
  result = result.replace(/\${userHome}/g, os.homedir());

  // Character used by the operating system to separate components in file paths
  result = result.replace(/\${pathSeparator}/g, path.sep);

  // Shorthand for ${pathSeparator}
  result = result.replace(/\${\/}/g, path.sep);

  // Path to the running VS Code executable
  result = result.replace(/\${execPath}/g, process.execPath);

  // Task runner's current working directory upon the startup of VS Code
  result = result.replace(/\${cwd}/g, process.cwd());

  // Path of the folder opened in VS Code
  result = result.replace(
    /\${workspaceFolder}/g,
    relevantWorkspaceFolder?.uri.fsPath || ''
  );

  // Name of the folder opened in VS Code without any slashes (/)
  result = result.replace(
    /\${workspaceFolderBasename}/g,
    relevantWorkspaceFolder?.name || ''
  );

  // Currently opened file
  result = result.replace(/\${file}/g, filePath);

  // Currently opened file's folder path
  result = result.replace(/\${fileDirname}/g, path.dirname(filePath));

  // Currently opened file's folder name
  result = result.replace(
    /\${fileDirnameBasename}/g,
    path.basename(path.dirname(filePath))
  );
  // Currently opened file's basename
  result = result.replace(/\${fileBasename}/g, path.basename(fileName));

  // Currently opened file's basename with no file extension
  result = result.replace(
    /\${fileBasenameNoExtension}/g,
    path.basename(fileName, path.extname(fileName))
  );

  // Currently opened file's extension
  result = result.replace(/\${fileExtname}/g, path.extname(fileName));

  // Currently opened file relative to workspaceFolder
  const relative = vscode.workspace.asRelativePath(doc?.uri || '', false);
  result = result.replace(/\${relativeFile}/g, relative || '');

  // Currently opened file's dirname relative to workspaceFolder
  result = result.replace(
    /\${relativeFileDirname}/g,
    path.dirname(relative || '')
  );

  // Currently opened file's workspace folder
  const ws = vscode.workspace.getWorkspaceFolder(doc!.uri);
  result = result.replace(/\${fileWorkspaceFolder}/g, ws?.uri.fsPath || '');

  // Currently selected line number in the active file
  result = result.replace(
    /\${lineNumber}/g,
    String(editor?.selection.active.line || 0 + 1)
  );

  // Currently selected column number in the active file
  result = result.replace(
    /\${columnNumber}/g,
    String(editor?.selection.active.character || 0 + 1)
  );

  // Currently selected text in the active file
  result = result.replace(
    /\${selectedText}/g,
    doc?.getText(editor?.selection) || ''
  );

  // Environment variables (e.g. ${env:HOME}, ${env:PATH})
  result = result.replace(/\${env:([^}]+)}/g, (_, varName: string) => {
    return process.env[varName] ?? '';
  });

  // Workspace or global configuration settings (e.g. ${config:editor.fontSize})
  result = result.replace(/\${config:([^}]+)}/g, (_, settingPath: string) => {
    const value = vscode.workspace.getConfiguration().get(settingPath);
    return value !== undefined ? String(value) : '';
  });

  // Name of the default build task
  if (/\${defaultBuildTask}/.test(result)) {
    const tasks = await vscode.tasks.fetchTasks();
    const defaultBuildTask = tasks.find(
      (t) => t.group === vscode.TaskGroup.Build && t.group.isDefault === true
    );
    result = result.replace(
      /\${defaultBuildTask}/g,
      defaultBuildTask?.name || ''
    );
  }

  return result;
}
