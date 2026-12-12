//const config = require('./config.json');
const Discord = require('discord.js');
//const fs = require('fs');
const {google} = require('googleapis');
//const bot = new Discord.Client();
const {tls} = require("./funcs.js");
const weather = require('weather-js');
//function sayVoiceJJ(bot, mess, args) { TODO offed
//}
google.options({
    timeout: 1000,
    auth: process.env.GOOGLE_API_KEY,
    params: {
        quotaUser: 'artur.maza22@gmail.com'
    }
});

function sheetSchedule(bot, mess) {
    const sheets = google.sheets({
        version: 'v4',
        auth: process.env.GOOGLE_API_KEY
    });

    sheets.spreadsheets.values.get({
            spreadsheetId: '19n6Fp01Tx6HqKMAQ3jNDaEhKNGXgEW5hQRa6IIUKAW0',
            range: 'main_list!A1:AP37',
        }, (err, res) => {
            if (err) return console.log("The API returned an error: " + err);
            for(let i = 0; i < 32; i++){ // 36
                for(let j = 0; j < 32; j++){ // res[0].length
                   console.log(i + '|' + j + '|' + res.data.values[i][j]);
                    if(res.data.values[i][j] === '*45*'){ //name
                        tls.test();
                        mess.channel.send(
                            `${res.data.values[i-1][0].replace('День - ','')}\n` +
                            `**-- 1 Пара --** \n `+
                            `${ tls.formatPair(res.data.values[i+2][j]) }\n` +
                            `**-- 2 Пара --**\n` +
                            `${ tls.formatPair(res.data.values[i+3][j])}\n` +
                            `**-- 3 Пара --**\n` +
                            `${ tls.formatPair(res.data.values[i+4][j]) }\n`+
                            `**-- 4 Пара --**\n`+
                            `${ tls.formatPair(res.data.values[i+5][j]) }\n`
                        );
                        return;
                    }
                }
            }
        }
    );
}

function getCurrDate( offday = 0){
    const date = new Date()
    let currDay = date.getDate() + offday ;
    let currMonth = date.getMonth()+1;
    if (currDay <= 9){
        currDay = "0" + (currDay);
    }
    if (currMonth <= 9){
        currMonth = "0" + currMonth;
    }
    return ( currDay + "." + currMonth )
}

function findHoliday(mess, Date, time, text, res ){
    let daySushko = tls.getRandomInt(1,8);

    if ( daySushko === 5 ) {
        mess.channel.send(`[${Date}] `+ time +` День АЛЕКСЕЯ СУШКО. `+ text +` 🎉 `, {
            files: ["https://i.imgur.com/orwEbmb.jpg"]});
        return;
    }

    for (let i = 0; i < 366; i++) {
        console.log(i + '|' + res.data.values[i][0] + '|' + res.data.values[i][1]);
        if (res.data.values[i][0] === Date) {
            // find amount holidays in day
            let j = 0;
            while( res.data.values[i][++j] !== "_" ) {}
            let selectedDay = res.data.values[i][tls.getRandomInt(1,j-1)]
            mess.channel.send(`[${Date}] `+ time +` ${selectedDay}. `+ text +` 🎉 `);
            return;
        }
    }
}
function specialDate(bot, mess, args) {
    const sheets = google.sheets({
        version: 'v4',
        auth: process.env.GOOGLE_API_KEY
    });
    console.log("ARG = " + args[1]);

    sheets.spreadsheets.values.get({
            spreadsheetId: '1qSQcT_qluUa9QxTfhsDIMJ-nuJuG_HGCFR02vz5ddWU',
            range: 'pindos!A2:M367',
        }, (err, res) => {
            if (err) return console.log("The API returned an error: " + err);
            let Date = getCurrDate();

            if (args[1].toLowerCase() === "завтра"){
                Date = getCurrDate(1);
                findHoliday(mess,Date,"Завтра", "С наступающим!", res);
            }
            else if (args[1].toLowerCase() === "вчера"){
                Date = getCurrDate(-1)
                findHoliday(mess,Date,"Вчера","С прошедшим!", res);
            }
            else if (args[1] === ''){
                findHoliday(mess,Date,"Сегодня","С праздником!", res);
            }
            else {
                findHoliday(mess,args[1],"","", res);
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
    mess.channel.send( `${randEmoji}` )
}

function say(bot, mess) {
    // Разговорная функция //
    let botMessage = mess.content.split(' ').slice(1).join(' ');
    mess.channel.send(botMessage).then( mess.channel.send(mess.author) );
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

sendWeather = function (bot, mess) {

    weather.find( { search: '220000' , degreeType: 'C'}, function ( err, result ) {
      if (err) console.log(err);
      let dataWeather = result[0];
      let currentWeather = dataWeather.current;
      const weatherEmbed = new Discord.MessageEmbed()
            .setColor('#0099ff')
            .setTitle('Погода')
            //.setThumbnail('https://i.imgur.com/ZCCeCeb.jpg')
            .addFields(
                { name: 'Статус', value: `${currentWeather.skytext}` },
                { name: 'Температура', value: `${currentWeather.temperature}°C`, inline: true },
            )
           // .addField('Inline field title', 'Some value here', true);
        //.setFooter('Some footer text here', 'https://i.imgur.com/wSTFkRM.png');

        mess.channel.send(weatherEmbed);

    })

}

function help(bot, mess){
    const helpEmbed = new Discord.MessageEmbed()
        .setAuthor('ТЛС', 'https://i.imgur.com/Q8ur5BJ.jpg')
        .setColor('#b2cf5f')
        .setTitle('Команды ТЛС')
        //.setThumbnail('https://i.imgur.com/ZCCeCeb.jpg')
        .addFields(
            { name: 'Общие команды', value: `В разработке` },
            { name: 'Звуковые команды', value: `В разработке` },
        )
    // .addField('Inline field title', 'Some value here', true);
    .setFooter('Some footer text here', 'https://i.imgur.com/wSTFkRM.png');

    mess.channel.send(helpEmbed);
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