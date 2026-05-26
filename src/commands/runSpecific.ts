import * as vscode from "vscode";

import { loadCommands }
from "../utils/loadCommands";

import { sendCommand }
from "../utils/sendCommand";

export function registerRunSpecific(
    context: vscode.ExtensionContext
) {

    return vscode.commands.registerCommand(
        "ptero.runSpecific",

        async (commandName: string) => {

            const data = loadCommands();

            const command =
                data[commandName];

            if (!command) {
                return;
            }

            const apiKey =
                await context.secrets.get(
                    "ptero.apiKey"
                );

            if (!apiKey) {

                vscode.window.showErrorMessage(
                    "API Key not configured."
                );

                return;
            }

            try {

                await sendCommand(
                    command,
                    data.config.serverId,
                    data.config.panelUrl,
                    apiKey
                );

                vscode.window.showInformationMessage(
                    `Executed: ${commandName}`
                );

            } catch (err: any) {

                vscode.window.showErrorMessage(
                    err.message
                );
            }
        }
    );
}