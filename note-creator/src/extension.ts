import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('note-creator.createNote', async () => {
    const noteTitle = await vscode.window.showInputBox({
      prompt: 'Enter note title',
      placeHolder: 'e.g. Meeting Notes'
    });

    if (!noteTitle) {
      vscode.window.showWarningMessage('Note title is required!');
      return;
    }

    const workspaceFolders = vscode.workspace.workspaceFolders;
let basePath: string;

if (workspaceFolders && workspaceFolders.length > 0) {
  basePath = workspaceFolders[0].uri.fsPath;
} else {
  // fallback to user home directory
  basePath = require('os').homedir();
}

const notesDir = path.join(basePath, 'notes');


    // const notesDir = path.join(workspaceFolders[0].uri.fsPath, 'notes');
    if (!fs.existsSync(notesDir)) {
      fs.mkdirSync(notesDir);
    }

    const fileName = noteTitle.toLowerCase().replace(/\s+/g, '-') + '.md';
    const filePath = path.join(notesDir, fileName);

    const noteContent = `# ${noteTitle}\n\nCreated on: ${new Date().toLocaleString()}\n\n---\n\n`;

    fs.writeFileSync(filePath, noteContent);

    const document = await vscode.workspace.openTextDocument(filePath);
    await vscode.window.showTextDocument(document);

    vscode.window.showInformationMessage(`Note '${noteTitle}' created successfully!`);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
