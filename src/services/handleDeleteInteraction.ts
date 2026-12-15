import { ButtonInteraction } from "discord.js";

export async function handleDeleteInteraction(interaction: ButtonInteraction) {
    if (interaction.customId === 'delete-cancel') {
        return interaction.update({
            content: 'No messages were deleted.',
            components: [],
        });
    }

    if (interaction.customId !== 'delete-confirm') return;

    await interaction.deferUpdate();

    const guild = interaction.guild;

    if (!guild)
        return interaction.reply({
            content: 'This action must be performed in the server.',
            components: [],
        });

    const logChannel = await guild?.channels
        .fetch(process.env.LOG_CHANNEL_ID!)
        .catch(() => null);

    if (!logChannel?.isTextBased()) {
        return interaction.update({
            content: 'Could not find `#challenge-log`.',
            components: [],
        });
    }

    const messages = await logChannel.messages.fetch({ limit: 100 });

    if (messages.size === 0)
        return interaction.editReply({
            content: 'No messages found in `#challenge-log`.',
            components: [],
        });


    for (const message of messages.values()) {
        await message.delete().catch(() => null);
    }

    await interaction.editReply({
        content: `✅ Deleted ${messages.size} message(s) in \`#challenge-log\`.`,
        components: [],
    });
}