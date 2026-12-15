import { 
    InteractionHandler,
    InteractionHandlerTypes 
} from "@sapphire/framework";
import { handleDeleteInteraction } from "../services/handleDeleteInteraction.js";
import { ButtonInteraction } from "discord.js";

export class DeleteInteractionHandler extends InteractionHandler {
    constructor(context: InteractionHandler.LoaderContext, options: InteractionHandler.Options) {
        super(context, {
            ...options,
            interactionHandlerType: InteractionHandlerTypes.Button,
        });
    }

    parse(interaction: ButtonInteraction) {
        return interaction.customId === 'delete-confirm' ||
            interaction.customId === 'delete-cancel'
            ? this.some()
            : this.none();
    }

    async run(interaction: any) {
        return handleDeleteInteraction(interaction);
    }
}