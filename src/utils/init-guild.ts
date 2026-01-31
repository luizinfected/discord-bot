import 'dotenv/config';
import { InstallGuildCommands } from './utils.js';
import { CHALLENGE_COMMAND } from '../factory/challenge.command.js';
import { DEV_COMMAND } from '../factory/dev.command.js';
import { TEST_COMMAND } from '../factory/test.command.js';
import { MUSIC_COMMAND, STOP_MUSIC_COMMAND, QUEUE_MUSIC_COMMAND} from '../factory/music.command.js';

const ALL_COMMANDS = [DEV_COMMAND, TEST_COMMAND, CHALLENGE_COMMAND, MUSIC_COMMAND, STOP_MUSIC_COMMAND, QUEUE_MUSIC_COMMAND];

if(process.env.GUILD_ID && process.env.APP_ID) {
  InstallGuildCommands(process.env.APP_ID, process.env.GUILD_ID, ALL_COMMANDS);
}else {
    console.warn('GUILD_ID or APP_ID not set in environment variables. Skipping guild command installation.');
}