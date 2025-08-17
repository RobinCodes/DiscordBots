const {Client, IntentsBitField, ActionRowBuilder, ButtonBuilder, ButtonStyle} = require('discord.js')
const {token} = require('../config.json')

const client = new Client({intents: [
    IntentsBitField.Flags.Guilds,
    IntentsBitField.Flags.GuildMembers,
    IntentsBitField.Flags.GuildMessages,
    IntentsBitField.Flags.MessageContent
]})

client.on('ready', async (c) => {
    try {
        console.log("Bot online.")
        const channel = await client.channels.cache.get('1286003241888387154');
        if (!channel) return;

        const row = new ActionRowBuilder()
        
        row.components.push(
            new ButtonBuilder().setCustomId('create-channel').setLabel("Igénylés").setStyle(ButtonStyle.Primary)
        )

        channel.send({
            content: 'Itt kérelmezheted a SZIG-imon Starter Pack-et!\n Elemei:\n - 100 Ft 1. Pack\n - 250 Ft első 10 Pack',
            components: [row],
        })
    } catch (err) {
        console.log(err)
    }
})

client.login(token)