import { ButtonInteraction } from "discord.js";

export async function handleDeleteInteraction(interaction: ButtonInteraction) {
    if (interaction.customId === 'delete-cancel') {
        return interaction.reply({
            content: 'No messages were deleted.',
            ephemeral: true,
        });
    }

    const client = (globalThis as { client?: { guilds: { cache: Map<string, any> } } }).client;
    const guild = client?.guilds.cache.get(process.env.GUILD_ID!);
    if(!guild) return;

    const logChannel = await guild?.channels
        .fetch(process.env.LOG_CHANNEL_ID!)
        .catch(() => null);

    const messages = await logChannel.messages.fetch({ limit: 100 });
    if (messages.size === 0)
        return interaction.editReply({
            content: 'No messages found in #challenge-log.',
        });

    for (const message of messages.values()) {
        await message.delete().catch(() => null);
    }

    await interaction.update({
        content: `✅ Deleted ${messages.size} message(s) in \`#challenge-log\`.`,
    });
}