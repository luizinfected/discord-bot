
import type { Command } from "../types/discord.types";

export const MUSIC_COMMAND: Command = {
  name: 'play',
  description: 'Toca uma música!',
  type: 1,
  options: [
    {
      name: 'query',
      type: 3, // STRING
      description: 'Nome ou link da música',
      required: true,
    },
  ],
};

export const STOP_MUSIC_COMMAND: Command = {
  name: 'stop',
  description: 'Para a música e limpa a fila!',
  type: 1,
};    

export const QUEUE_MUSIC_COMMAND: Command = {
  name: 'queue',
  description: 'Mostra a fila de músicas!',
  type: 1,
};    