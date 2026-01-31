import type { Command } from "../types/discord.types";

export const DEV_COMMAND: Command = {
  name: 'dev',
  description: 'Returns a info from dev',
  type: 1,
  integration_types: [0, 1],
  contexts: [0, 1, 2],
};