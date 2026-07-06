const { Client, GatewayIntentBits } = require('discord.js');

// Cria o cliente do bot com as permissões necessárias
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Quando o bot estiver pronto
client.once('ready', () => {
    console.log(`Bot online como ${client.user.tag}!`);
});

// Quando receber uma mensagem
client.on('messageCreate', (message) => {
    // Ignora mensagens de outros bots
    if (message.author.bot) return;

    // Comando !ping
    if (message.content === '!ping') {
        message.reply('Pong!');
    }

    // Comando !hello
    if (message.content === '!hello') {
        message.reply(`Olá, ${message.author}!`);
    }
});

// Loga o bot com o token
client.login(process.env.DISCORD_TOKEN);