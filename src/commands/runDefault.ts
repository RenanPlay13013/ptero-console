import * as vscode from "vscode";

import { loadCommands }
from "../utils/loadCommands";

import { sendCommand }
from "../utils/sendCommand";

export function registerRunDefault(
    context: vscode.ExtensionContext
) {

    return vscode.commands.registerCommand(
        "ptero.runDefault",

        async () => {

            const data = loadCommands();

            const selected =
                context.workspaceState.get<string>(
                    "defaultCommand"
                );

            if (!selected) {

                vscode.window.showErrorMessage(
                    "No default command selected."
                );

                return;
            }

            const command = data[selected];

            if (!command) {

                vscode.window.showErrorMessage(
                    "Command not found."
                );

                return;
            }

            const config = data.config;

            if (
                !config.panelUrl ||
                !config.serverId ||
                !config.apiKey
            ) {

                vscode.window.showErrorMessage(
                    "Configure commands.json first."
                );

                return;
            }

            try {

                await sendCommand(
                    command,
                    config.serverId,
                    config.panelUrl,
                    config.apiKey
                );

                vscode.window.showInformationMessage(
                    `Executed: ${selected}`
                );

            } catch (err: any) {

                vscode.window.showErrorMessage(
                    err.message
                );
            }
        }
    );
}