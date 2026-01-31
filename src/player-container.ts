import { Client, Events, GatewayIntentBits } from 'discord.js';
import { Player } from 'discord-player';
import { DefaultExtractors, SpotifyExtractor, AppleMusicExtractor } from '@discord-player/extractor';
import 'dotenv/config';


export const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates] });
client.login(process.env.DISCORD_TOKEN);


export const player = new Player(client);
player.extractors.loadMulti([SpotifyExtractor, AppleMusicExtractor, DefaultExtractors[3]]);
console.log('Extractors registered:', [...player.extractors.store.keys()]);


client.once(Events.ClientReady, (readyClient) => {
    console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

player.events.on('playerStart', (queue, track) => {
    console.log('Fila atual:', queue.tracks.toArray().map(t => t.title));
    queue.metadata.channel.send(`Started playing **${track.title}**!`);
});