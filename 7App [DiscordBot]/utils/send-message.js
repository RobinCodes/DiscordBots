const {Client, IntentsBitField, ActionRowBuilder, ButtonBuilder, ButtonStyle} = require('discord.js')
const {token} = require('../config.json')

const client = new Client({intents: [
    IntentsBitField.Flags.Guilds,
    IntentsBitField.Flags.GuildMembers,
    IntentsBitField.Flags.GuildMessages,
    IntentsBitField.Flags.MessageContent
]})

const roles = [
    {
        id: '1276855403774218291',
        label: 'Youtuber',
    },
    /*{
        id: '1276855360803835904',
        label: 'Manager',
    },*/
    {
        id: '1277275754215772251',
        label: 'Zusz művek ping',
    },
]

client.on('ready', async (c) => {
    try {
        const channel = await client.channels.cache.get('1367225220615766097');
        if (!channel) return;

        const row = new ActionRowBuilder()
        roles.forEach((role) => {
            row.components.push(
                new ButtonBuilder().setCustomId(role.id).setLabel(role.label).setStyle(ButtonStyle.Primary)
            )
        })

        channel.send({
            content: 'Claim or remove a role below',
            components: [row],
        })
    } catch (error) {
        console.log(error);
    }
})


client.login(token);