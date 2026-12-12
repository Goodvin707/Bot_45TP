process.env.FFMPEG_PATH = require("ffmpeg-static");

const { Client, GatewayIntentBits, ActivityType } = require("discord.js");
const { joinVoiceChannel, createAudioPlayer, createAudioResource } = require("@discordjs/voice");
const { Ytdl, Quality } = require("@distube/ytdl-core");
const rcs = require("./comms.js");

const COUNT_CHANNEL_ID = "771064619958796309";
const yt = new Ytdl({
    cookie: process.env.YOUTUBE_COOKIE || undefined,
});

const bot = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildEmojisAndStickers,
        GatewayIntentBits.DirectMessages,
    ],
});

bot.once("clientReady", () => {
    console.log("Работать готов!");
    bot.user.setPresence({
        status: "online",
        activities: [{ type: ActivityType.Watching, name: "Лекция по ОСЕ" }],
    });

    setInterval(async () => {
        try {
            const channel = await bot.channels.fetch(COUNT_CHANNEL_ID);
            if (!channel || !channel.isTextBased()) return;
            const messages = await channel.messages.fetch({ limit: 1 });
            const lastMessage = messages.first();
            if (!lastMessage || lastMessage.author.bot) return;
            const value = Number.parseInt(lastMessage.content, 10);
            if (Number.isNaN(value)) return;
            await channel.send(String(value + 1));
        } catch (error) {
            console.error(error);
        }
    }, 60 * 1000);
});

const clips = [
    { words: ["дио", "джоджо", "коно", "дыо"], url: "https://youtu.be/HaGkk60kcjQ", time: 3 },
    { words: ["дага", "отказываюсь", "рохан", "котовару"], url: "https://youtu.be/Cc7oi_D4WtI", time: 7 },
    { words: ["какуён", "какёин", "черри", "вишенка"], url: "https://www.youtube.com/watch?v=6zZlQ1WSn5U", time: 11 },
    { words: ["гадза", "гадзила"], url: "https://youtu.be/OmtmYwbCdCc", time: 9 },
    { words: ["смэрццц", "paimon.exe", "smert.exe"], url: "https://www.youtube.com/watch?v=iZBNDAGrbSs", time: 10 },
];

bot.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    const cont = message.content.toLowerCase();
    const clip = clips.find((item) => item.words.includes(cont));
    if (clip) await play(message, clip.url, clip.time);
});

async function play(mess, url, time) {
    const voiceChannel = mess.member?.voice?.channel;
    if (!voiceChannel) return mess.channel.send("Тебя нету в гс!");

    let info;
    try {
        info = await yt.getInfo(url);
    } catch (error) {
        console.error(error);
        return mess.channel.send("Ролик не открылся.");
    }

    const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: voiceChannel.guild.id,
        adapterCreator: voiceChannel.guild.voiceAdapterCreator,
    });
    const player = createAudioPlayer();
    player.on("error", (error) => console.error(error));

    try {
        const stream = yt.download(info, {
            quality: Quality.HighestAudio,
            filter: { hasAudio: true, hasVideo: false },
        });
        const resource = createAudioResource(stream, { inlineVolume: true });
        resource.volume?.setVolumeLogarithmic(1);
        connection.subscribe(player);
        player.play(resource);
    } catch (error) {
        console.error(error);
        connection.destroy();
        return mess.channel.send("Ролик не открылся.");
    }

    setTimeout(() => {
        player.stop();
        connection.destroy();
    }, time * 1000);
}

bot.on("messageCreate", (msg) => {
    if (msg.author.id === bot.user?.id) return;
    const comm = msg.content.trim() + " ";
    const commName = comm.slice(0, comm.indexOf(" ")).toLowerCase();
    const messArr = comm.split(" ");

    for (const command of rcs.comms) {
        const name = command.name;
        const hit = Array.isArray(name) ? name.includes(commName) : name === commName;
        if (hit) command.out(bot, msg, messArr);
    }
});

if (require.main === module) {
    if (!process.env.BOT_TOKEN) {
        console.error("Нет переменной BOT_TOKEN");
        process.exit(1);
    }
    bot.login(process.env.BOT_TOKEN);
}

module.exports = { bot };
