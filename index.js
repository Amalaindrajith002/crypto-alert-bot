const WebSocket = require('ws');
const { Telegraf } = require('telegraf');
const express = require('express');

// Dummy Web Server for Render
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send('Crypto Bot is Alive and Running! 🚀'));
app.listen(PORT, () => console.log(`Web server running on port ${PORT}`));

// ඔයාගේ Bot Token එක
const token = '8645619071:AAFdwb3goqeFzaR0E2mwfdzyLV-6UyX6Fq0';
const bot = new Telegraf(token);

// ඔයාගේ අලුත් Chat ID එක
const myChatId = '1370255502';

const ws = new WebSocket('wss://stream.binance.com:9443/ws/solusdt@trade');
let lastPrice = 0;

console.log("Starting Binance WebSocket for SOL/USDT...");

bot.launch();

ws.on('message', function incoming(data) {
    const tradeData = JSON.parse(data);
    const currentPrice = parseFloat(tradeData.p);

    if (lastPrice !== 0) {
        const priceDiff = currentPrice - lastPrice;
        
        if (Math.abs(priceDiff) > 0.03) { 
            const msg = `🚨 ALERT: SOL/USDT Price moved!\n💰 Current Price: $${currentPrice}`;
            console.log(msg);
            
            bot.telegram.sendMessage(myChatId, msg).catch(err => console.error("Message Error:", err));
        }
    }
    
    lastPrice = currentPrice;
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));