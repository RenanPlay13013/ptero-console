import * as vscode from "vscode";

import { ensureCommandsFile }
from "./utils/ensureCommandsFile";

import { registerRunDefault }
from "./commands/runDefault";

import { registerSelectDefault }
from "./commands/selectDefault";

import { registerSetApiKey }
from "./commands/setApiKey";

import { registerRunSpecific }
from "./commands/runSpecific";

import { CommandsProvider }
from "./providers/CommandsProvider";

export async function activate(
    context: vscode.ExtensionContext
) {

    ensureCommandsFile();

    const provider =
        new CommandsProvider();

    vscode.window.registerTreeDataProvider(
        "pteroCommands",
        provider
    );

    context.subscriptions.push(
        registerRunDefault(context)
    );

    context.subscriptions.push(
        registerSelectDefault(context)
    );

    context.subscriptions.push(
        registerSetApiKey(context)
    );

    context.subscriptions.push(
        registerRunSpecific(context)
    );

    const item =
        vscode.window.createStatusBarItem(
            vscode.StatusBarAlignment.Left
        );

    function updateStatusBar() {

        const selected =
            context.workspaceState.get<string>(
                "defaultCommand"
            );

        item.text =
            selected
                ? `$(play) ${selected}`
                : "$(play) Select Command";

        item.tooltip =
            "Run default command";

        item.command =
            selected
                ? "ptero.runDefault"
                : "ptero.selectDefault";
    }

    updateStatusBar();

    item.show();

    context.subscriptions.push(item);

    context.subscriptions.push(

        vscode.commands.registerCommand(
            "ptero.refresh",

            () => {
                provider.refresh();
                updateStatusBar();
            }
        )
    );

    vscode.workspace.onDidSaveTextDocument(
        (document) => {

            if (
                document.fileName.endsWith(
                    "commands.json"
                )
            ) {

                provider.refresh();
            }
        }
    );

    const existingKey =
        await context.secrets.get(
            "ptero.apiKey"
        );

    if (!existingKey) {

        vscode.window
            .showWarningMessage(
                "API Key not configured.",
                "Configure"
            )

            .then(async result => {

                if (
                    result === "Configure"
                ) {

                    await vscode.commands.executeCommand(
                        "ptero.setApiKey"
                    );
                }
            });
    }
}

export function deactivate() {}