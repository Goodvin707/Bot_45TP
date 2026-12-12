const { EmbedBuilder } = require('discord.js');
const { google } = require('googleapis');
const { tls } = require("./funcs.js");

google.options({
    timeout: 10000,
    auth: process.env.GOOGLE_API_KEY,
    params: {
        quotaUser: 'artur.maza22@gmail.com'
    }
});

function sheetCell(rows, i, j) {
    if (i < 0 || !rows[i] || rows[i][j] == null) return '';
    return String(rows[i][j]);
}

function sheetSchedule(bot, mess) {
    if (!process.env.GOOGLE_API_KEY) {
        mess.channel.send('Нет GOOGLE_API_KEY');
        return;
    }
    const sheets = google.sheets({
        version: 'v4',
        auth: process.env.GOOGLE_API_KEY
    });

    sheets.spreadsheets.values.get({
            spreadsheetId: '19n6Fp01Tx6HqKMAQ3jNDaEhKNGXgEW5hQRa6IIUKAW0',
            range: 'main_list!A1:AP37',
        }, (err, res) => {
            if (err) return console.log("The API returned an error: " + err);
            const rows = res.data.values || [];
            for(let i = 0; i < 32; i++){
                for(let j = 0; j < 32; j++){
                   console.log(i + '|' + j + '|' + sheetCell(rows, i, j));
                    if(sheetCell(rows, i, j) === '*45*'){
                        tls.test();
                        const day = sheetCell(rows, i - 1, 0).replace('День - ', '');
                        mess.channel.send(
                            `${day}\n` +
                            `**-- 1 Пара --** \n `+
                            `${ tls.formatPair(sheetCell(rows, i + 2, j)) }\n` +
                            `**-- 2 Пара --**\n` +
                            `${ tls.formatPair(sheetCell(rows, i + 3, j))}\n` +
                            `**-- 3 Пара --**\n` +
                            `${ tls.formatPair(sheetCell(rows, i + 4, j)) }\n`+
                            `**-- 4 Пара --**\n`+
                            `${ tls.formatPair(sheetCell(rows, i + 5, j)) }\n`
                        );
                        return;
                    }
                }
            }
            mess.channel.send('В таблице нет метки *45*.');
        }
    );
}

function getCurrDate(offday = 0) {
    const date = new Date(Date.now() + offday * 24 * 60 * 60 * 1000);
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Minsk',
        day: '2-digit',
        month: '2-digit',
    }).formatToParts(date);
    const day = parts.find((part) => part.type === 'day').value;
    const month = parts.find((part) => part.type === 'month').value;
    return day + '.' + month;
}

function findHoliday(mess, date, time, text, res) {
    let daySushko = tls.getRandomInt(1, 8);

    if (daySushko === 5) {
        mess.channel.send({
            content: `[${date}] ${time} День АЛЕКСЕЯ СУШКО. ${text} 🎉`,
            files: ["https://i.imgur.com/orwEbmb.jpg"],
        });
        return;
    }

    const rows = res.data.values || [];
    for (let i = 0; i < rows.length && i < 366; i++) {
        const row = rows[i];
        if (!row || row[0] !== date) continue;
        let j = 1;
        while (j < row.length && row[j] !== "_") j++;
        if (j <= 1) return;
        const selectedDay = row[tls.getRandomInt(1, j - 1)];
        mess.channel.send(`[${date}] ${time} ${selectedDay}. ${text} 🎉`);
        return;
    }
}
function specialDate(bot, mess, args) {
    if (!process.env.GOOGLE_API_KEY) {
        mess.channel.send('Нет GOOGLE_API_KEY');
        return;
    }
    const sheets = google.sheets({
        version: 'v4',
        auth: process.env.GOOGLE_API_KEY
    });
    const arg = args[1] || '';
    console.log("ARG = " + arg);

    sheets.spreadsheets.values.get({
            spreadsheetId: '1qSQcT_qluUa9QxTfhsDIMJ-nuJuG_HGCFR02vz5ddWU',
            range: 'pindos!A2:M367',
        }, (err, res) => {
            if (err) return console.log("The API returned an error: " + err);
            let Date = getCurrDate();

            if (arg.toLowerCase() === "завтра"){
                Date = getCurrDate(1);
                findHoliday(mess,Date,"Завтра", "С наступающим!", res);
            }
            else if (arg.toLowerCase() === "вчера"){
                Date = getCurrDate(-1)
                findHoliday(mess,Date,"Вчера","С прошедшим!", res);
            }
            else if (arg === ''){
                findHoliday(mess,Date,"Сегодня","С праздником!", res);
            }
            else {
                findHoliday(mess,arg,"","", res);
            }
        }
    );
}

function randOn(bot, mess) {
    let emoji_name = [
        "766299054682144809", "768829503135809536", "773086467332243476", "769622988969869373", "769619494988677150", "773486492936830987"
    ];
    let randEmojiName = emoji_name[Math.floor(Math.random() * (emoji_name.length))];
    const randEmoji = bot.emojis.cache.get(randEmojiName);
    if (!randEmoji) return mess.channel.send('Эмодзи не нашёл.');
    mess.channel.send(`${randEmoji}`);
}

function say(bot, mess) {
    let botMessage = mess.content.split(' ').slice(1).join(' ');
    if (botMessage) mess.channel.send(botMessage);
    mess.channel.send(`${mess.author}`);
}


function invocation(bot, mess) {
    mess.channel.send("@everyone")
}

function kavo(bot, mess) {
    mess.channel.send("Каво")
}

function jakFresko(bot, mess) {
    mess.channel.send("© Жак Фреско")
}

const classmates = [
    {
        nid: "artur",
        name: ["артур", "мазаник", "маза", "f21"],
        imgs: ["https://i.imgur.com/GOLyDKp.jpg", "https://i.imgur.com/ZCCeCeb.jpg","https://i.imgur.com/HDnh8Gt.jpg"],
    },
    {
        nid: "lemon",
        name: ["лимон", "лемон", "былинский", "былинск"],
        imgs: ["https://i.imgur.com/X2hNtTN.jpg", "https://i.imgur.com/vYuEVZ5.jpg", "https://i.imgur.com/hMC5L53.jpg",
            "https://i.imgur.com/TjVL6k7.jpg", "https://i.imgur.com/spwetuz.jpg", "https://i.imgur.com/i6Ucz2G.jpg",
            "https://i.imgur.com/xPMFPVL.jpg", "https://i.imgur.com/lS4QQOE.jpg", "https://i.imgur.com/x9Zju7b.jpg",
            "https://i.imgur.com/rhq6Rbt.jpg","https://i.imgur.com/JXcoXnv.jpg"],
    },
    {
        nid: "marina",
        name: ["марин", "чертил"],
        imgs: ["https://i.imgur.com/RvQBhB8.jpg", "https://i.imgur.com/UzCjCKk.jpg", "https://i.imgur.com/uLu7BIU.jpg",
        "https://i.imgur.com/4CvK9r5.jpg","https://i.imgur.com/fUQCUS0.jpg"],
    },
    {
        nid: "sania",
        name: ["сан", "саня", "радевич"],
        imgs: ["https://i.imgur.com/u62BKQs.jpg", "https://i.imgur.com/KFkhSGV.jpg", "https://i.imgur.com/Z13MPlL.jpg",
            "https://i.imgur.com/dcafS8a.jpg","https://i.imgur.com/p9X4f77.png"],
    },
    {
        nid: "vania",
        name: ["иван", "ваня","ван","замиралов","падж"],
        imgs: ["https://i.imgur.com/E1c60Hn.jpg", "https://i.imgur.com/WGXvtqm.png", "https://i.imgur.com/ykYZSXA.png",
            "https://i.imgur.com/DRq9p9p.png"],
    }
];

function sendStudPhoto(bot, mess, args) {
    if (!args[1]) return;
    let img;
    let len = args[1].length - 1;
    for (let stud in classmates) {
        let sName = classmates[stud].name;
        if ( sName.includes(args[1])
            || (args[1][len] === 'а' && sName.includes( args[1].slice(0,-1).toLowerCase() ))
            || (args[1][len] === 'у' && sName.includes( args[1].slice(0,-1).toLowerCase() ))
            || (args[1][len] === 'ю' && sName.includes( args[1].slice(0,-1).toLowerCase() ))
            || (args[1][len-1] === 'г' && sName.includes(args[1].slice(0,-3).toLowerCase() ))
        ) {
            img = classmates[stud].imgs.randElement();
            tls.sendImg(mess, img);
        }
    }
}

function skyText(code) {
    if (code === 0) return 'Ясно';
    if (code <= 3) return 'Облачно';
    if (code === 45 || code === 48) return 'Туман';
    if (code >= 51 && code <= 57) return 'Морось';
    if (code >= 61 && code <= 67) return 'Дождь';
    if (code >= 71 && code <= 77) return 'Снег';
    if (code >= 80 && code <= 82) return 'Ливень';
    if (code === 85 || code === 86) return 'Снегопад';
    if (code >= 95) return 'Гроза';
    return 'Код ' + code;
}

async function sendWeather(bot, mess) {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=53.900345&longitude=27.561417&current=temperature_2m,weather_code&timezone=Europe%2FMinsk';
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Open-Meteo ' + response.status);
        const data = await response.json();
        const current = data.current;
        const weatherEmbed = new EmbedBuilder()
            .setColor(0x0099ff)
            .setTitle('Погода')
            .addFields(
                { name: 'Статус', value: skyText(current.weather_code) },
                { name: 'Температура', value: `${current.temperature_2m}°C`, inline: true },
            );
        await mess.channel.send({ embeds: [weatherEmbed] });
    } catch (err) {
        console.log(err);
        mess.channel.send('Погоду не достал.');
    }
}

function help(bot, mess){
    const helpEmbed = new EmbedBuilder()
        .setAuthor({ name: 'ТЛС', iconURL: 'https://i.imgur.com/Q8ur5BJ.jpg' })
        .setColor(0xb2cf5f)
        .setTitle('Команды ТЛС')
        .addFields(
            { name: 'Общие команды', value: 'В разработке' },
            { name: 'Звуковые команды', value: 'В разработке' },
        )
        .setFooter({ text: 'Some footer text here', iconURL: 'https://i.imgur.com/wSTFkRM.png' });

    mess.channel.send({ embeds: [helpEmbed] });
}
// Список комманд //
const comms_list = [
    {
        name: ["расписание","дай расписание","расп"],
        out: sheetSchedule,
        about: "Расписание МГэКэшника"
    },
    {
        name: ["ладна","30с","ты гей!","газ","газа нету","я съел деда","хуй пизда сковорода","ладно","жак фреско","сколько","сколько?","...","блядь"],
        out: jakFresko,
        about: "Цитаты Жака Фреско"
    },
    {
        name: "пикча",
        out: randOn,
        about: "Рандом емоджи однагрупэра"
    },
    {
        name: "праздник",
        out: specialDate,
        about: "Ае день Алексея Сушко"
    },
    {
        name: ["покажи","пакажи"],
        out: sendStudPhoto,
        about: "Показывает фото введеного человека"
    },
    {
        name: "скажи",
        out: say,
        about: "Тестовая команда"
    },
    {
        name: "помоги",
        out: help,
        about: "Показывает команды ТЛС"
    },
    // { //TODO offed
    //    name: ["дио","джотаро","джоджо"],
    //    out: sayVoiceJJ,
    //    about: "Озвучка персонажей, о да"
    //},
    {
      name: "призыв",
      out: invocation,
      about: "Вызов всех"
    },
    {
        name: "каво",
        out: kavo,
        about: "Каво"
    },
    {
        name: "погода",
        out: sendWeather,
        about: "Получить данные о погоде"
    },
];

module.exports.comms = comms_list;
module.exports.getCurrDate = getCurrDate;