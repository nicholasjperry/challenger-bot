import { 
    InteractionHandler,
    InteractionHandlerTypes 
} from "@sapphire/framework";
import { handleDeleteInteraction } from "../services/handleDeleteInteraction.js";

export class DeleteInteractionHandler extends InteractionHandler {
    constructor(context: InteractionHandler.LoaderContext, options: InteractionHandler.Options) {
        super(context, {
            ...options,
            interactionHandlerType: InteractionHandlerTypes.Button,
        });
    }

    async run(interaction: any) {
        return handleDeleteInteraction(interaction);
    }
}