import * as fs from "fs";
import * as path from "path";
import * as vscode from "vscode";

export interface CommandsFile {
    config: {
        panelUrl: string;
        serverId: string;
        apiKey: string;
    };

    [key: string]: any;
}

export function loadCommands(): CommandsFile {

    const workspace =
        vscode.workspace.workspaceFolders?.[0];

    if (!workspace) {
        throw new Error("Workspace not found.");
    }

    const filePath = path.join(
        workspace.uri.fsPath,
        "commands.json"
    );

    const raw = fs.readFileSync(
        filePath,
        "utf8"
    );

    return JSON.parse(raw);
}