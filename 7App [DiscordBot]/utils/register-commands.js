const {REST, Routes, ApplicationCommandOptionType} = require('discord.js')
const {token, client_id, guild_id} = require('../config.json')

const rest = new REST({ version:'10' }).setToken(token)

const commands = [
    {
        name: 'ping',
        description: "Replies with the bot's ping.",
        options: [
            {
                name: 'silent',
                description: 'Wheter the interaction should be silent or no.',
                type: ApplicationCommandOptionType.Boolean,
                required: false,
            },
        ],
    },
    {
        name: 'nickname',
        description: "Change a user's nickname.",
        options: [
            {
                name: 'user',
                description: 'The user whose name you want to change.',
                type: ApplicationCommandOptionType.User,
                required: true,
            },
            {
                name: 'name',
                description: 'The nickname to be given.',
                type: ApplicationCommandOptionType.String,
                required: true,
            },
            {
                name: 'silent',
                description: 'Wheter the interaction should be silent or no.',
                type: ApplicationCommandOptionType.Boolean,
                required: false,
            },
        ],
    },
    {
        name: 'purge',
        description: 'Purge an amount of messages from the channel.',
        options: [
            {
                name: 'amount',
                description: 'The amount of messages to delete.',
                type: ApplicationCommandOptionType.Number,
                required: true,
            },
            {
                name: 'silent',
                description: 'Wheter the interaction should be silent or no.',
                type: ApplicationCommandOptionType.Boolean,
                required: false,
            },
        ],
    },
    {
        name: 'slowmode',
        description: 'Set a specific slowmode for the channel.',
        options: [
            {
                name: 'channel',
                description: 'The channel to change the slowmode of.',
                type: ApplicationCommandOptionType.Channel,
                required: true,
            },
            {
                name: 'seconds',
                description: 'The amount of seconds to enable slowmode to.',
                type: ApplicationCommandOptionType.Number,
                required: true,
            },
            {
                name: 'silent',
                description: 'Wheter the interaction should be silent or no.',
                type: ApplicationCommandOptionType.Boolean,
                required: false,
            },
        ],
    },
    {
        name: 'level',
        description: 'Get the level of a user.',
        options: [
            {
                name: 'user',
                description: "The user whose level you want to check. OPTIONAL",
                type: ApplicationCommandOptionType.User,
                required: false,
            },
            {
                name: 'silent',
                description: 'Wheter the interaction should be silent or no.',
                type: ApplicationCommandOptionType.Boolean,
                required: false,
            },
        ],
    },
    {
        name: 'lockdown',
        description: 'Locks all channels. Always silent interaction.',
    },
    {
        name: 'reverse-lockdown',
        description: 'Unlocks all channels. Always silent interaction.',
    },
    {
        name: 'lock',
        description: 'Locks specified channel.',
        options: [
            {
                name: 'channel',
                description: "The channel to lock. Defaults to this channel.",
                type: ApplicationCommandOptionType.Channel,
                required: false,
            },
            {
                name: 'silent',
                description: 'Wheter the interaction should be silent or no.',
                type: ApplicationCommandOptionType.Boolean,
                required: false,
            },
        ],
    },
    {
        name: 'unlock',
        description: 'Unlocks specified channel.',
        options: [
            {
                name: 'channel',
                description: "The channel to unlock. Defaults to this channel.",
                type: ApplicationCommandOptionType.Channel,
                required: false,
            },
            {
                name: 'silent',
                description: 'Wheter the interaction should be silent or no.',
                type: ApplicationCommandOptionType.Boolean,
                required: false,
            },
        ],
    },
]

async function registerCommands() {try {
    console.log("Registering slash (/) commands....")
    await rest.put(Routes.applicationGuildCommands(client_id, guild_id), { body: [] }); // clear all guild-specific
    await rest.put(Routes.applicationCommands(client_id), { body: [] }); // clear all
    await rest.put(Routes.applicationCommands(client_id), { body: commands })
    console.log("Successfully registered slash (/) commands.")
} catch (error) {
    console.log(error)
}}

registerCommands()