export async function sendCommand(command: string, serverId: string, panelUrl: string, apiKey: string) {
    const response = await fetch(`${panelUrl}/api/client/servers/${serverId}/command`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Accept": "Application/vnd.pterodactyl.v1+json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ command })

        }
    )

    if (!response.ok) {

        const text =
            await response.text();

        throw new Error(
            `Erro ${response.status}: ${text}`
        );
    }
}