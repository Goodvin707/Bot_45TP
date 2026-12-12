/**
 * Метод возвращает случайное значение массива при это удаляя его
 */
Object.defineProperty(
    Object.prototype,
    'randElement',
    {
        value: function() {
            let rand = Math.floor(Math.random() * this.length);
            return this[rand];
        }
    }
);

/**
 * Провярка пустая ли строка
 */
String.prototype.isEmpty = function() {
    return (!this.trim() || this.length === 0 );
};

function test()  {
    console.log("test");
}

formatPair = function( text ) {
    if ( text.isEmpty() ) {
        return "Нету";
    }
    if ( text.indexOf('2') !== -1) {
        let s_pos = text.indexOf(')')+1;
        let l_pos = text.indexOf('2');
        text = text.replace( text.slice(  s_pos , l_pos), " \n" );

        s_pos = text.lastIndexOf(')')+1;
        l_pos = text.lastIndexOf('.')+1;
        text = text.replace( text.slice(  s_pos , l_pos), " " );
    }
    else {
        let s_pos = text.indexOf(')')+1;
        let l_pos = text.lastIndexOf('.')+1;
        text = text.replace( text.slice(  s_pos , l_pos), " " );
    }
    return text;
}

sendImg = function (mess, img){
    mess.channel.send('', { files: [img] }); //"https://i.imgur.com/orwEbmb.jpg"
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}
/**
 * Бросок Монетки (1 или 0)
 */
function coinToss() {
    return Boolean( Math.floor( Math.random() * 2) );
}

const tls = { test, formatPair, sendImg , getRandomInt, coinToss };
module.exports.tls = tls;