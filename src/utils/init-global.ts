import { InstallGlobalCommands } from "./utils.js";
import { CHALLENGE_COMMAND } from "../factory/challenge.command.js";
import { DEV_COMMAND } from "../factory/dev.command.js";
import { TEST_COMMAND } from "../factory/test.command.js";
import { MUSIC_COMMAND, STOP_MUSIC_COMMAND } from "../factory/music.command.js";
import 'dotenv/config';

export class commandFactory {
    allCommands = [DEV_COMMAND, TEST_COMMAND, CHALLENGE_COMMAND, MUSIC_COMMAND, STOP_MUSIC_COMMAND]
    constructor() {
        InstallGlobalCommands(process.env.APP_ID, this.allCommands);
    }
}