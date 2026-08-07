const WebSocket = require('ws');
const { Telegraf } = require('telegraf');

// ඔයාගේ Bot Token එක
const token = '8645619071:AAFdwb3goqeFzaR0E2mwfdzyLV-6UyX6Fq0';
const bot = new Telegraf(token);

// ඔයාගේ අලුත් Chat ID එක
const myChatId = '1370255502';

const ws = new WebSocket('wss://stream.binance.com:9443/ws/solusdt@trade');
let lastPrice = 0;

console.log("Starting Binance WebSocket for SOL/USDT...");
console.log("Bot is running & listening to Binance... 🚀");

bot.launch();

ws.on('message', function incoming(data) {
    const tradeData = JSON.parse(data);
    const currentPrice = parseFloat(tradeData.p);

    if (lastPrice !== 0) {
        const priceDiff = currentPrice - lastPrice;
        
        // ප්‍රයිස් එක ඩොලර් 0.02 කින් වෙනස් වුණොත් (Testing වලට ලේසි වෙන්න)
        if (Math.abs(priceDiff) > 0.02) { 
            const msg = `🚨 ALERT: SOL/USDT Price moved!\n💰 Current Price: $${currentPrice}`;
            console.log(msg);
            
            // කෙලින්ම ඔයාගේ ෆෝන් එකට ඇලර්ට් එක යවනවා
            bot.telegram.sendMessage(myChatId, msg).catch(err => console.error("Message Error:", err));
        }
    }
    
    lastPrice = currentPrice;
});

// සර්වර් එක නවත්තද්දි බොට් වත් හරියටම නවත්තන්න
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));