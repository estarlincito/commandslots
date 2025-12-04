# Command Slots

Command Slots gives you **26 customizable terminal commands** — from **A to Z** — that you configure in your `settings.json` and trigger however you want.

Think of them as empty “action slots” where you drop your favorite commands, scripts, or workflows. Then you bind them to shortcuts, palette commands, or both.

Your flow, your rules.

---

## 🚀 How It Works

Each letter from **A** to **Z** is a slot.

You assign a command to a slot in your VS Code settings.
When you run `Command Slots: Run slot A` (or B–Z), the extension:

1. Creates a dedicated terminal (named **Command Slots**) if it doesn’t exist.
2. Resolves variables like `${file}`, `${workspaceFolder}`, `${env:PATH}`, etc.
3. Sends your command to the terminal.
4. Shows the terminal depending on your visibility preference.

---

## ⚙️ Configuration

Open your `settings.json` and set any slot:

```jsonc
{
  "commandslots.slotA": "echo 'Running A on ${fileBasename}'",
  "commandslots.slotB": "npm run dev",
  "commandslots.terminalVisibility": "preserveFocus"
}
```

### Available options

#### Slots

`commandslots.slotA` … `commandslots.slotZ`
Each accepts a `string | null`.

#### Terminal visibility

```json
"commandslots.terminalVisibility": "always" | "preserveFocus" | "never"
```

---

## ⌨️ Keybindings (optional but powerful)

Bind any slot to any shortcut in `keybindings.json`:

```jsonc
{
  "key": "ctrl+alt+a",
  "command": "commandslots.runA"
}
```

Repeat for B–Z depending on what your workflow needs.

---

## 🧩 Supported Variables

Your commands can use [VS Code-style variables](https://code.visualstudio.com/docs/reference/variables-reference):

- `${userHome}` Path of the user's home folder
- `${workspaceFolder}` Path of the folder opened in VS Code
- `${workspaceFolderBasename}` Name of the folder opened in VS Code without any slashes (/)
- `${file}` Currently opened file
- `${fileWorkspaceFolder}` Currently opened file's workspace folder
- `${relativeFile}` Currently opened file relative to workspaceFolder
- `${relativeFileDirname}` Currently opened file's dirname relative to workspaceFolder
- `${fileBasename}` Currently opened file's basename
- `${fileBasenameNoExtension}` Currently opened file's basename with no file extension
- `${fileExtname}` Currently opened file's extension
- `${fileDirname}` Currently opened file's folder path
- `${fileDirnameBasename}` Currently opened file's folder name
- `${cwd}` Task runner's current working directory upon the startup of VS Code
- `${lineNumber}` Currently selected line number in the active file
- `${columnNumber}` Currently selected column number in the active file
- `${selectedText}` Currently selected text in the active file
- `${execPath}` Path to the running VS Code executable
- `${defaultBuildTask}` Name of the default build task
- `${pathSeparator}` Character used by the operating system to separate components in file paths
- `${/}` Shorthand for `${pathSeparator}`

---

## 📦 Commands

The extension contributes 26 commands:

```
Command Slots: Run slot A
Command Slots: Run slot B
…
Command Slots: Run slot Z
```

Each runs whatever you configured in its matching slot.

---

## 🌱 Why This Exists

Sometimes you don’t want full tasks, or scripts, or heavy automation.
You just want quick, lightweight command triggers directly in your editor.

That’s all this extension does:
**26 small doors you can open to whatever workflow you dream up.**

## License 📄

MIT License – see [LICENSE](LICENSE) for details.

**Author:** Estarlin R ([estarlincito.com](https://estarlincito.com))
