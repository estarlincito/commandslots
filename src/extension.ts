import * as vscode from 'vscode';

import { resolveVariable } from './utils';

const slots = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
let terminal: vscode.Terminal | undefined;

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.window.onDidCloseTerminal((closed) => {
      if (closed === terminal) terminal = undefined;
    })
  );

  for (const slot of slots) {
    context.subscriptions.push(
      vscode.commands.registerCommand(`commandslots.run${slot}`, async () => {
        const cmd = vscode.workspace
          .getConfiguration('commandslots')
          .get<string>(`slot${slot}`);

        if (!cmd?.trim()) return;

        if (!terminal) {
          terminal = vscode.window.createTerminal({
            name: 'Command Slots',
          });
        }

        const terminalVisibility = vscode.workspace
          .getConfiguration('commandslots')
          .get<'always' | 'preserveFocus' | 'never'>('terminalVisibility');

        if (terminalVisibility === 'always') terminal.show();
        if (terminalVisibility === 'preserveFocus') terminal.show(true);

        const text = await resolveVariable(cmd.trim());
        terminal.sendText(text);
      })
    );
  }
}
