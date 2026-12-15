import { Command } from "@sapphire/framework";
import { 
    ActionRowBuilder,
    ButtonBuilder, 
    ButtonStyle, 
    PermissionFlagsBits 
} from "discord.js";

export class DeleteCommand extends Command {
    public constructor(context: Command.LoaderContext, options: Command.Options) {
        super(context, {
            ...options,
            name: 'delete',
            description: 'Delete all challenges in #challenge-log',
        });
    }

    public override registerApplicationCommands(registry: Command.Registry) {
        registry.registerChatInputCommand(builder => 
            builder
                .setName(this.name)
                .setDescription(this.description),
                {
                    guildIds: [process.env.GUILD_ID!],
                    idHints: [],
                }
        );
    }

    public override async chatInputRun(interaction: Command.ChatInputCommandInteraction) {
        // Delete all challenges in #challenge-log
        if (!interaction.memberPermissions?.has(PermissionFlagsBits.BanMembers)) {
            return interaction.reply({
                content: 'You do not have permission to use this command.',
                ephemeral: true,
            });
        }

        await interaction.deferReply({ ephemeral: true });

        const client = (globalThis as { client?: { guilds: { cache: Map<string, any> } } }).client;
        const guild = client?.guilds.cache.get(process.env.GUILD_ID!);
        if(!guild) return;

        const logChannel = await guild?.channels
            .fetch(process.env.LOG_CHANNEL_ID!)
            .catch(() => null);

        if (!logChannel || !logChannel.isTextBased()) return;

        const deleteButtonsRow = new ActionRowBuilder<ButtonBuilder>().addComponents(
            new ButtonBuilder()
                .setCustomId(`delete-confirm`)
                .setLabel('Yes')
                .setStyle(ButtonStyle.Success),
            new ButtonBuilder()
                .setCustomId(`delete-cancel`)
                .setLabel('No')
                .setStyle(ButtonStyle.Danger)
        );
        
        await interaction.editReply({
            content: `Are you sure you want to delete all messages in \`#challenge-log\`? This action cannot be undone.`,
            components: [deleteButtonsRow],
        });
    }
}