import * as vscode from "vscode";

import { loadCommands }
from "../utils/loadCommands";

export function registerSelectDefault(
    context: vscode.ExtensionContext
) {

    return vscode.commands.registerCommand(
        "ptero.selectDefault",

        async () => {

            const data = loadCommands();

            const commands = Object.keys(data)
                .filter(k => k !== "config");

            const selected =
                await vscode.window.showQuickPick(
                    commands
                );

            if (!selected) {
                return;
            }

            await context.workspaceState.update(
                "defaultCommand",
                selected
            );

            await vscode.commands.executeCommand("ptero.refresh")

            vscode.window.showInformationMessage(
                `Default: ${selected}`
            );
        }
    );
}