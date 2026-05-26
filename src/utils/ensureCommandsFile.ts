import * as fs from "fs";
import * as path from "path";
import * as vscode from "vscode";

export function ensureCommandsFile() {

    const workspace =
        vscode.workspace.workspaceFolders?.[0];

    if (!workspace) {
        return;
    }

    const filePath = path.join(
        workspace.uri.fsPath,
        "commands.json"
    );

    if (fs.existsSync(filePath)) {
        return;
    }

    const defaultContent = {
        config: {
            panelUrl: "",
            serverId: ""
        },

        hello: "say hello!"
    };

    fs.writeFileSync(
        filePath,
        JSON.stringify(defaultContent, null, 2)
    );

    vscode.window.showInformationMessage(
        "created commands.json in workspace root."
    );
}