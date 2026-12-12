const Discord = require("discord.js");
const rcs = require("./comms.js"); // require commands
const fs = require("fs");
const bot = new Discord.Client();
const ytdl = require("ytdl-core");

bot.on("ready", () => {
    console.log("Работать готов!");
    bot.user.setPresence({
        status: "online",
        activity: {
            type: "WATCHING",
            name: "Лекция по ОСЕ",
        },
    });

    setInterval(function () {
        let channel = bot.channels.cache.get("771064619958796309");
        channel.messages
            .fetch({ limit: 1 })
            .then((messages) => {
                let lastMessage = messages.first();
                if (!lastMessage.author.bot) {
                    let int_msg = Number.parseInt(lastMessage);
                    int_msg++;
                    lastMessage = int_msg.toString();
                    bot.channels.cache.get("771064619958796309").send(`${lastMessage}`);
                }
            })
            .catch(console.error);
    }, 60 * 1000);
});
// TODO Переделать под одну функцию с разными таблицами и видосами + сделать аргумент timeout бота
// Сделать циклом конт.инклуды
bot.on("message", async (message) => {
    let cont = message.content.toLowerCase();
    let dio = ["дио", "джоджо", "коно", "дыо"];
    if (dio.includes(cont)) {
        await play(message, "https://youtu.be/HaGkk60kcjQ", 3);
    }
    let daga = ["дага", "отказываюсь", "рохан", "котовару"];
    if (daga.includes(cont)) {
        await play(message, "https://youtu.be/Cc7oi_D4WtI", 7);
    }
    let kakyoin = ["какуён", "какёин", "черри", "вишенка"];
    if (kakyoin.includes(cont)) {
        await play(message, "https://www.youtube.com/watch?v=6zZlQ1WSn5U", 11);
    }
    let gadzilla = ["гадза", "гадзила"];
    if (gadzilla.includes(cont)) {
        await play(message, "https://youtu.be/OmtmYwbCdCc", 9);
    }
    let paimon = ["смэрццц", "paimon.exe", "smert.exe"];
    if (paimon.includes(cont)) {
        await play(message, "https://www.youtube.com/watch?v=iZBNDAGrbSs", 10);
    }
});

async function play(mess, url, time) {
    const voiceChannel = mess.member.voice.channel;
    if (!voiceChannel) return mess.channel.send("Тебя нету в гс!");

    let connection = await voiceChannel.join();

    const dispatcher = connection.play(ytdl(url)).on("error", (error) => console.error(error));

    dispatcher.setVolumeLogarithmic(4);
    setTimeout(() => voiceChannel.leave(), time * 1000);
}

bot.on("message", (msg) => {
    // Реагирование на сообщения
    if (msg.author.username !== bot.user.username && msg.author.discriminator !== bot.user.discriminator) {
        let comm = msg.content.trim() + " ";
        let comm_name = comm.slice(0, comm.indexOf(" "));
        let messArr = comm.split(" ");

        for (let comm_i in rcs.comms) {
            let main_comm = rcs.comms[comm_i].name;
            if (Array.isArray(main_comm)) {
                if (main_comm.includes(comm_name.toLowerCase())) {
                    rcs.comms[comm_i].out(bot, msg, messArr);
                }
            } else {
                if (main_comm === comm_name.toLowerCase()) {
                    rcs.comms[comm_i].out(bot, msg, messArr);
                }
            }
        }
    }
});

bot.login(process.env.BOT_TOKEN);
