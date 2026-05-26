import * as vscode from "vscode";

import { loadCommands }
from "../utils/loadCommands";

export class CommandsProvider
implements vscode.TreeDataProvider<CommandItem> {

    private _onDidChangeTreeData =
        new vscode.EventEmitter<void>();

    readonly onDidChangeTreeData =
        this._onDidChangeTreeData.event;

    refresh() {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(
        element: CommandItem
    ): vscode.TreeItem {

        return element;
    }

    getChildren(): CommandItem[] {

        const data = loadCommands();

        return Object.keys(data)
            .filter(k => k !== "config")
            .map(name => {

                return new CommandItem(
                    name
                );
            });
    }
}

class CommandItem
extends vscode.TreeItem {

    constructor(
        public readonly commandName: string
    ) {

        super(
            commandName,
            vscode.TreeItemCollapsibleState.None
        );

        this.tooltip =
            commandName;

        this.description = true;

        this.contextValue =
            "commandItem";

        this.command = {
            command: "ptero.runSpecific",
            title: "Run",
            arguments: [commandName]
        };

        this.iconPath =
            new vscode.ThemeIcon(
                "play"
            );
    }
}