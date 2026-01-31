import { Member, type InteractionRequest } from "../types/discord.types";
import { getRandomEmoji } from "../utils/utils.js";
import { Request, Response } from "express";
import {
  ButtonStyleTypes,
  InteractionResponseFlags,
  InteractionResponseType,
  InteractionType,
  MessageComponentTypes,
} from "discord-interactions";
import { player, client } from "../player-container.js";

export class CommandService {
  constructor() {}

  async commandResolver(req: Request, res: Response) {
    const { type, data, member } = req.body as InteractionRequest;
    const commandName = data?.name;
    const guildId = req.body.guild_id;
    const memberInfo = member as Member | undefined;

    if (type === InteractionType.PING) {
      return res.send({ type: InteractionResponseType.PONG });
    }

    /**
     * Handle slash command requests
     * See https://discord.com/developers/docs/interactions/application-commands#slash-commands
     */
    if (type === InteractionType.APPLICATION_COMMAND) {
      if (commandName === "test") {
        return res.send({
          type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
          data: {
            flags: InteractionResponseFlags.IS_COMPONENTS_V2,
            components: [
              {
                type: MessageComponentTypes.TEXT_DISPLAY,
                content: `hello world ${getRandomEmoji()}`,
              },
            ],
          },
        });
      }

      if (commandName === "dev") {
        return res.send({
          type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
          data: {
            flags: InteractionResponseFlags.IS_COMPONENTS_V2,
            components: [
              {
                type: MessageComponentTypes.TEXT_DISPLAY,
                style: ButtonStyleTypes.PRIMARY,
                content: `hello dev ${
                  memberInfo?.user.global_name
                } ${getRandomEmoji()}`,
              },
            ],
          },
        });
      }

      if (commandName === "play") {
        const query = data.options?.find(
          (opt: { name: string; value: string }) => opt.name === "query"
        )?.value as string;
        const guild = await client.guilds.fetch(guildId);
        const memberId = member!.user.id;
        const guildMember = await guild.members.fetch(memberId);
        const voiceChannel = guildMember.voice.channel;
        const textChannel = await guild.channels.fetch(req.body.channel_id);

        if (!voiceChannel) {
          return res.send({
            type: 4,
            data: { content: "Você precisa estar em um canal de voz!" },
          });
        }

        try {
          const { track } = await player.play(voiceChannel, query, {
            nodeOptions: {
              metadata: {
                channel: textChannel,
              },
            },
          });

          return res.send({
            type: 4,
            data: { content: `**${track.title}** adicionado à fila!` },
          });
        } catch (e) {
          return res.send({
            type: 4,
            data: { content: `Erro ao tocar: ${e}` },
          });
        }
      }

      if (commandName === "stop") {
        const queueObj = player.nodes.get(guildId);
        if (queueObj) {
          queueObj.tracks.clear();
          queueObj.node.stop();
        }
        return res.send({
          type: 4,
          data: {
            content: `Música parada e fila limpa!`,
          },
        });
      }

      if (commandName === "queue") {
        const queueObj = player.nodes.get(guildId);
        if (!queueObj || queueObj.tracks.size === 0) {
          return res.send({ type: 4, data: { content: "Fila vazia!" } });
        }
        const tracks = queueObj.tracks
          .toArray()
          .map((t, i) => `${i + 1}. ${t.title}`)
          .join("\n");
        return res.send({ type: 4, data: { content: `Fila:\n${tracks}` } });
      }

      console.error(`unknown command: ${commandName}`);
      return res.status(400).json({ error: "unknown command" });
    }
  }
}
