import * as vscode from "vscode";

export function registerSetApiKey(
    context: vscode.ExtensionContext
) {

    return vscode.commands.registerCommand(
        "ptero.setApiKey",

        async () => {

            const apiKey =
                await vscode.window.showInputBox({
                    prompt: "Pterodactyl API Key",
                    password: true,
                    ignoreFocusOut: true
                });

            if (!apiKey) {
                return;
            }

            await context.secrets.store(
                "ptero.apiKey",
                apiKey
            );

            vscode.window.showInformationMessage(
                "API Key saved."
            );
        }
    );
}