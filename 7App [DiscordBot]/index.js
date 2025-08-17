const { Client, IntentsBitField, ActivityType, GatewayIntentBits, ChannelType, PermissionFlagsBits, PermissionsBitField, AuditLogEvent } = require('discord.js');
const fs = require('fs')
const { token, guild_id, devs, createVoice_id, log_channel } = require('./config.json');
let { count } = require('./config.json');
var convertible;
var personalChannel;
const adminChannels = ["1292876388654911600","1292876409068584980","1309176211037225071","1283472963861086282","1286003241888387154","1276851502345883729", "1276851313774428233", "1276855860236386368", "1276900339651711016", "1368947381445464211", "1370122883048931488", "1368911881745465426", "1276851214260113438"]
//first is log, second is private chat, third is komoly matek, fourth is szig imon, fifth is szig imon igénylés, sixth is archive channel 1 (rangok kérése), seventh is bejelentések, eight is yt-promo, ninth is Zusz művek, tenth is spam-for-Laci, eleventh is totally_legal_stuff, Twelveth is spam (not admin but locked cosntantly), thirteenth is archive channel 2 (7th grade chat)

const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.Guilds
    ]
});

let status = [
    {
        name: 'Tryhardnam',
        type: ActivityType.Streaming,
        url: 'https://www.youtube.com/watch?v=AYhE05BQS_g',
    },
    {
        name: 'Trainspotter-peti',
        type: ActivityType.Streaming,
        url: 'https://www.youtube.com/watch?v=CMfSevwCCgs',
    },
];

// Log when online, and rotating status for promotion.
client.on('ready', () => {
    try {
        console.log("Bot is online.");
        
        setInterval(() => {
            let random = Math.floor(Math.random() * status.length);
            client.user.setActivity(status[random]);
        }, 10000);
    } catch (err) {
        console.log(err)
    }
});


client.on('interactionCreate', async (interaction) => {
    try { // logging
        const channel = client.channels.cache.get(log_channel)
        if (channel) { // if is for the SZIGimon and role requests
            if (interaction.customId == "1276855403774218291" || interaction.customId == "1277275754215772251" || interaction.customId == "create-channel") {
                if (interaction.customId == 'create-channel') {
                    channel.send(`**SZIG-imon Request \n Made by: ${interaction.user.username} (${interaction.user.id})`)
                } else {
                    if (interaction.member.roles.cache.has(interaction.guild.roles.cache.get(interaction.customId).id)) {
                        channel.send(
                            `**Removed Role from Self** \n` + 
                            `Person: ${interaction.user.username} (${interaction.user.id}) \n` + 
                            `Removed Role: ${interaction.guild.roles.cache.get(interaction.customId)} (${interaction.guild.roles.cache.get(interaction.customId).id})`)
                    } else {
                        channel.send(
                            `**Added Role to Self** \n` + 
                            `Person: ${interaction.user.username} (${interaction.user.id}) \n` +
                            `Added Role: ${interaction.guild.roles.cache.get(interaction.customId)} (${interaction.guild.roles.cache.get(interaction.customId).id})`)
                    }
                }
            } else { // else is for commands logging
                const options = interaction.options.data;
                
                // Format options nicely
                var formatted_options = options.map(opt => {
                    let value = opt.value;

                    if (opt.user) value = `${opt.user.username} (${opt.user.id})`
                    else if (opt.member) value = `${opt.member.username} (${opt.member.id})`;
                    else if (opt.channel) value = `#${opt.channel.name} (${opt.channel.id})`;
                    else if (opt.role) value = `@${opt.role} (${opt.role.id})`;
                    else if (typeof value === 'boolean') value = value ? '✅ True' : '❌ False';

                    return `• ${opt.name}: ${value}`;
                }).join('\n');

                if (!formatted_options) {
                    formatted_options = "Default."
                }

                channel.send(
                    `**Command Used** \n` + 
                    `Command: /${interaction.commandName} \n` + 
                    `Executed by: ${interaction.user.username} (${interaction.user.id}) \n` + 
                    `Used Channel: <#${interaction.channelId}> (${interaction.channelId}) \n` + 
                    `Arguments: \n ${formatted_options}`)
            }
        } else {
            return
        }
    } catch (err) {
        console.log(err)
    }
    try {
        if (interaction.isButton()) { // for the SZIG-imon request and the roles

            if (interaction.customId === 'create-channel') {
                const guild = interaction.guild;
                const roleID = '1286381696710873218';
                const userID = interaction.user.id;
                const channelName = interaction.user.username + ' igénylése'
        
                try {
                    const newChannel = await guild.channels.create({
                        name: channelName, 
                        type: ChannelType.GuildText,
                        permissionOverwrites: [
                            {
                                id: guild.id, 
                                deny: [PermissionFlagsBits.ViewChannel],
                            },
                            {
                                id: roleID,
                                allow: [PermissionFlagsBits.ViewChannel],
                            },
                            {
                                id: userID, 
                                allow: [PermissionFlagsBits.ViewChannel],
                            }
                        ]
                    });
        
                    await interaction.reply({ content: `Az igénylésedet itt tudod leírni: ${newChannel}`, ephemeral: true });
                } catch (err) {
                    console.log(err);
                }
            }
        

            if (interaction.customId === 'create-channel') return;

            await interaction.deferReply({ ephemeral: true });

            const role = interaction.guild.roles.cache.get(interaction.customId);

            if (!role) {
                interaction.editReply({
                    content: "Sorry, that role doesn't exist anymore.",
                });
                return;
            }

            const hasRole = interaction.member.roles.cache.has(role.id);
            if (hasRole) {
                await interaction.member.roles.remove(role);
                await interaction.editReply(`The role ${role.name} has been removed from you.`);
                return;
            }

            await interaction.member.roles.add(role);
            await interaction.editReply(`The role ${role.name} has been added to you.`);
        }

        if (!interaction.isChatInputCommand()) return;

        if (interaction.commandName === 'nickname') { // /nickname

            if (!interaction.member.permissions.has(PermissionsBitField.Flags.ManageNicknames)) {
                await interaction.reply({ ephemeral:true, content:"You do not have enough permissions to use this command!"});
                return;
            }

            const user = interaction.options.getUser('user');
            const nickname = interaction.options.getString('name');
            const silent = interaction.options.getBoolean('silent') 
            await interaction.deferReply({ ephemeral:silent })

            if (!user) {
                await interaction.editReply({
                    content: 'User not found.'
                })
                return;
            }

            const member = await interaction.guild.members.fetch(user.id).catch(console.error);
            if (member && member.setNickname) {
                await member.setNickname(nickname);

                await interaction.editReply({
                    content: member + "'s nickname changed to " + nickname
                })
            } else {
                await interaction.editReply({
                    content: 'Failed to set nickname.'
                })
            }
        }

        if (interaction.commandName === 'purge') { // /purge
            try {
                if (interaction.options.getNumber('amount') > 99) { // Discord integer limitation
                    await interaction.reply({ephemeral:interaction.options.getBoolean('silent'), content:"Int value should be less than 100."});
                    return;
                }
            } catch (e) {
                console.log(e)
                return;
            }

            if (!interaction.member.permissions.has(PermissionsBitField.Flags.ManageMessages)) {
                await interaction.reply({ ephemeral:true, content:"You do not have enough permissions to use this command!"});
                return;
            }

            const amount = interaction.options.getNumber('amount')
            const silent = interaction.options.getBoolean('silent') 
            await interaction.channel.bulkDelete(amount)
            await interaction.deferReply({ ephemeral:silent })
            
            await interaction.editReply({
                content: amount + ' messages deleted in ' + interaction.channel.name
            })
        }

        if (interaction.commandName === 'slowmode') { // /slowmode
            try {
                if (interaction.options.getNumber('seconds') > 21599) { // Discord integer limitation
                    await interaction.reply({ephemeral:interaction.options.getBoolean('silent'), content:"Int value should be less than 21600."});
                    return;
                }
            } catch (e) {
                console.log(e)
                return;
            }

            if (!interaction.member.permissions.has(PermissionsBitField.Flags.ManageChannels)) {
                await interaction.reply({ ephemeral:true, content:"You do not have enough permissions to use this command!"});
                return;
            }

            const channel = interaction.options.getChannel('channel')
            const amount = interaction.options.getNumber('seconds')
            const silent = interaction.options.getBoolean('silent') 
            await interaction.deferReply({ ephemeral: silent });
  
            if (channel) {
                if (channel.type === 0) {
                    channel.setRateLimitPerUser(amount)
                    await interaction.editReply({
                        content: 'Slowmode set to ' + amount + ' in ' + "<#"+channel+">" + '.'
                    })
                } else {
                    await interaction.editReply({
                        content: "<#"+channel+">"+" is not a text channel."
                    })
                }
                
            } else {
                await interaction.editReply({
                    content:'Channel was not found. Channel ID: ' + channel
                })
            }
        }

        if (interaction.commandName === 'ping') { // /ping
            const silent = interaction.options.getBoolean('silent')
            await interaction.deferReply({ ephemeral:silent }) 
            const reply = await interaction.fetchReply()
            const ping = reply.createdTimestamp - interaction.createdTimestamp
            interaction.editReply("Can't keep up! Client ping: " + ping + 'ms.')
        }

        if (interaction.commandName === 'level') { // /level
            const silent = interaction.options.getBoolean('silent')
            await interaction.deferReply({ ephemeral:silent })
            let chosenUser = null;
            if(interaction.options.getUser('user')) {
                chosenUser = interaction.options.getUser('user')
            } else {
                chosenUser = interaction.user
            }
            fs.readFile('7App [DiscordBot]/leveling.json', 'utf8', (err, data) => {
                if (err) {
                    console.log(err);
                    return;
                }

                try {
                    let levelingData = JSON.parse(data);     
                    let registeredUsers = levelingData.users    
        
                    let desiredUser = registeredUsers.find(user => user.id == chosenUser);
    
                    if (desiredUser == "undefined" || desiredUser == undefined) {
                        interaction.editReply('<@'+chosenUser+"> is level 0.")
                        return;
                    } else {
                        interaction.editReply(chosenUser.username +` (${desiredUser.id})'s level is ` + desiredUser.lv + '. ' + desiredUser.exp + '/' + desiredUser.lv*50 + 'EXP.')
                        return;
                    }
                } catch (e) {
                    console.log(e);
                    return;
                }

            })
        }

        if (interaction.commandName === 'lockdown') { // /lockdown
            await interaction.deferReply({ephemeral:true})
            const everyoneRole = interaction.guild.roles.everyone;

            if (!interaction.member.permissions.has("ManageChannels") && !devs.includes(interaction.user.id)) {
                return interaction.editReply("You don't have enough permissions to execute this command!");
            }
            
            interaction.guild.channels.cache.forEach(channel => {
                try {
                    if (!adminChannels.includes(channel.id))  { 
                        channel.permissionOverwrites.edit(everyoneRole, {
                            SendMessages: false
                        });
                    }
                } catch(e) {
                    console.log(e);
                }
                interaction.editReply("Lockdown executed.")
            })
        }

        if (interaction.commandName === 'lock') { // /lock
            const silent = interaction.options.getBoolean('silent') ?? true;
            const channel = interaction.options.getChannel('channel') ?? interaction.channel;
        
            await interaction.deferReply({ ephemeral: silent });
        
            if (!interaction.member.permissions.has("ManageChannels") && !devs.includes(interaction.user.id)) {
                return interaction.editReply("You don't have enough permissions to execute this command!");
            }
        
            const everyoneRole = interaction.guild.roles.everyone;
        
            await channel.permissionOverwrites.edit(everyoneRole, {
                SendMessages: false
            });
        
            interaction.editReply(`${channel} locked.`);
        }

        if (interaction.commandName === 'reverse-lockdown') { // /reverse-lockdown
            await interaction.deferReply({ephemeral:true})
            const everyoneRole = interaction.guild.roles.everyone;

            if (!interaction.member.permissions.has("ManageChannels") && !devs.includes(interaction.user.id)) {
                return interaction.editReply("You don't have enough permissions to execute this command!");
            }
            
            interaction.guild.channels.cache.forEach(channel => {
                try {
                    if (!adminChannels.includes(channel.id))  { 
                        channel.permissionOverwrites.edit(everyoneRole, {
                            SendMessages: true
                        });
                    }
                } catch(e) {
                    console.log(e);
                }
                interaction.editReply("All channels unlocked!")
            })
        }

        if (interaction.commandName === 'unlock') { // /unlock
            const silent = interaction.options.getBoolean('silent') ?? true;
            const channel = interaction.options.getChannel('channel') ?? interaction.channel;
        
            await interaction.deferReply({ ephemeral: silent });
        
            if (!interaction.member.permissions.has("ManageChannels") && !devs.includes(interaction.user.id)) {
                return interaction.editReply("You don't have enough permissions to execute this command!");
            }
        
            const everyoneRole = interaction.guild.roles.everyone;
        
            await channel.permissionOverwrites.edit(everyoneRole, {
                SendMessages: true
            });
        
            interaction.editReply(`${channel} unlocked.`);
        }
        

    } catch (err) {
        console.error(err);
        await interaction.reply('Internal error occured.')
    }
});


client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.channelId == '1276852307648315540') { // for suggestions
        try {
            await message.react('👍')
            await message.react('👎')
        } catch (err) {
            console.log(err)
        }
    }

    if (message.channelId == '1276876748080021596') { // for counting
        try {
            convertible = parseInt(message.content) == message.content;
            if(!convertible && devs.includes(message.author.id)) return;

            if (convertible > 21599) { // Discord integer limitation
                await message.channel.send("Int value should be less than 21600.");
                return;
            }

        } catch (e) {
            console.log(e);
            await message.channel.send("Int value should be less than 21600.");
            return;
        }
        try {
            convertible = parseInt(message.content) == message.content;
            if(!convertible && devs.includes(message.author.id)) return;


            fs.readFile('DiscordBots/Versions/7App/V1/config.json', 'utf8', (err, data) => {
                if (err) {
                  console.error(err);
                  return;
                }
              
                try {
                    let jsonObject = JSON.parse(data);               
                    let countAsInt = parseInt(jsonObject.count, 10);

                    if (message.author.id == jsonObject.lastReplier) { // same person as last one
                        message.reply('You should let others answer too! One at a time! Next number is ' + count + '.')
                    } else if (message.content == count) { // all good
                        count++
                        countAsInt += 1;
                        jsonObject.count = countAsInt.toString();
                        jsonObject.lastReplier = message.author.id
                        message.react('👍')
                    } else { // it was wrong number
                        message.reply('Wrong! Correct number was ' + count + '. Restarting from 1.')
                        countAsInt = 1;
                        count = 1;
                        jsonObject.count = countAsInt.toString();
                        jsonObject.lastReplier = ""
                    }

                    fs.writeFile('DiscordBots/Versions/7App/V1/config.json', JSON.stringify(jsonObject, null, 2), (err) => {
                    if (err) {
                        console.error(err);
                        return;
                    }
                    });
                } catch (e) {
                    console.log(e)
                }
              });
        } catch (err) {
            console.log(err);
            return;
        }
    }

    try { // for leveling
        if (message.channelId == "1288889234484101160") { // against spam channel
            return;
        }
        fs.readFile('7App [DiscordBot]/leveling.json', 'utf8', (err, data) => {
            if (err) {
              console.error(err);
              return;
            }

            try {
                let levelingData = JSON.parse(data);     
                let registeredUsers = levelingData.users          

                let user = registeredUsers.find(user => user.id == message.author.id);
            

                if (user) {
                    if (message.createdTimestamp > user.lastMessageTimestamp+3500) {
                        const charsCount = parseInt(message.content.length)
                        var expToGive = 5
                        for (let i = 0; i < charsCount/5; i++) {
                            expToGive++
                        } 
                        if (charsCount >= 100) {
                            expToGive = 20
                        }
                        expToGive = expToGive*user.booster // apply booster from economy
                        user.exp += expToGive
                        // lv up logic
                        if (user.lv == 0) {
                            user.lv += 1; 
                            user.exp = 0
                            message.reply('Level up! You just reached Lv. '+user.lv+"!")
                        } else if (user.exp >= user.lv * 50) {
                            user.lv += 1;  
                            user.exp = 0
                            message.reply('Level up! You just reached Lv. '+user.lv+"!")
                        }
                        
                        user.lastMessageTimestamp = message.createdTimestamp
                    }
                } else {
                    // register new user

                    let newUser = {
                        id: message.author.id,
                        exp: 0,  
                        lv: 0,
                        lastMessageTimestamp: message.createdTimestamp,
                        booster: 1,
                    };
                    registeredUsers.push(newUser);
                }
            

                fs.writeFile('7App [DiscordBot]/leveling.json', JSON.stringify(levelingData, null, 2), (err) => {
                    if (err) {
                        console.error(err);
                        return;
                    }
                
                });
            } catch (e) {
                console.log(e)
            }
        });
        // For Levelling Roles:
        fs.readFile('7App [DiscordBot]/leveling.json', 'utf8', (err, data) => {
            if (err) {
              console.error(err);
              return;
            }
            try {
                let levelingData = JSON.parse(data);     
                let registeredUsers = levelingData.users          

                let user = registeredUsers.find(user => user.id == message.author.id);
            

                if (user) {
                    const member = message.member;
                    const guildRoles = message.guild.roles.cache;
                    member.roles.add(guildRoles.get('1368894298245824652')); // LV 1
                    if (user.lv >= 5) {  
                        member.roles.add(guildRoles.get('1368894394362761256')); // LV 5
                        if (user.lv >= 10) {
                            member.roles.add(guildRoles.get('1368894487128178789')); // LV 10
                            if (user.lv >= 15) {
                                member.roles.add(guildRoles.get('1368897045758214245')); // LV 15
                                if (user.lv >= 20) {
                                    member.roles.add(guildRoles.get('1368894593864695890')); // LV 20
                                    if (user.lv >= 25) {
                                        member.roles.add(guildRoles.get('1370836431575974000')); // LV 25
                                        if (user.lv >= 30) {
                                            member.roles.add(guildRoles.get('1371079721894412309')); // LV 30
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            } catch (e) {
                console.log(e)
            }
        });
    } catch (err) {
        console.log(err)
    }
})


client.on('voiceStateUpdate', async (oldState, newState) => { // private vc
    try {
        if (newState.channelId === createVoice_id && oldState.channelId !== createVoice_id) {
            personalChannel = await oldState.guild.channels.create({
                name: oldState.member.user.tag + "'s Voice Channel",
                type: ChannelType.GuildVoice,
                    permissionOverwrites: [
                    {
                        id: guild_id,
                        deny: [
                            PermissionFlagsBits.ViewChannel, 
                            PermissionFlagsBits.Connect,
                        ],
                    },
                    {
                        id: newState.member.id,
                        allow: [
                            PermissionFlagsBits.ViewChannel,
                            PermissionFlagsBits.ManageChannels,
                            PermissionFlagsBits.SendMessages,
                        ],
                    },
                ],
            });
            await oldState.member.voice.setChannel(personalChannel)
            const channel = client.channels.cache.get(log_channel)
            channel.send(
                `**Private Voice Channel Created** \n` + 
                `Creator: ${newState.member.voice.member.user.username} (${newState.member.voice.member.user.id}) \n` + 
                `Voice Channel: <#${personalChannel.id}> (${personalChannel.id})`)
        }
        if (oldState.channelId && !newState.channelId) {
            if (personalChannel) {
                if (personalChannel.members.size < 1) {
                    const channel = client.channels.cache.get(log_channel)
                    channel.send(
                        `**Private Voice Channel Deleted** \n` + 
                        `Original Creator: ${newState.member.voice.member.user.username} (${newState.member.voice.member.user.id}) \n` + 
                        `Voice Channel: <#${personalChannel.id}> (${personalChannel.id}) \n` + 
                        `Cause: Everyone left the voice channel.`)
                    await oldState.guild.channels.delete(personalChannel)
                }
            }
        }
    } catch (err) {
        console.log(err)
    }
    
})


client.on('messageDelete', async (msg) => {
    const fetchedLogs = await msg.guild.fetchAuditLogs({
        limit: 1,
        type: AuditLogEvent.MessageDelete,
    });

    const msgDeletionLog = fetchedLogs.entries.first();
    const executor = msgDeletionLog?.executor || { username: 'Unknown', id: 'Unknown' };
    const code = Math.random().toString(36).substring(2, 10); // shorter readable code
    const logChannel = client.channels.cache.get(log_channel);

    if (msg.author.id === "1277605023131631797") {
        try {
            await logChannel.send(`# **${executor.username} (${executor.id}) deleted a bot log!** \n` +
                `Generated safety code to preserve data, code is before and after the data: ${code}\n\n`
            );
            await logChannel.send(`-------------------------------------------------------${code}\n `)

            const content = msg.content || '[No content]';

            const maxChunkSize = 1999

            const chunks = [];
            for (let i = 0; i < content.length; i += maxChunkSize) {
                chunks.push(content.slice(i, i + maxChunkSize));
            }

            for (let i = 0; i < chunks.length; i++) {
                const part = chunks[i];
                await logChannel.send(
                    `${part}`
                );
            }
            
            await logChannel.send(`\n-------------------------------------------------------${code}`)

            return;
        } catch (e) {
            console.error(e);
            logChannel.send("Message too long!");
        }
    }
    logChannel.send(
        `**Message Deletion**\n` +
        `Author: ${msg.author.username} (${msg.author.id})\n` +
        `Deleted by: ${executor.username} (${executor.id})\n` +
        `In channel: <#${msg.channelId}> (${msg.channelId})\n` +
        `Message: `
    );
    try {
        const code = Math.random().toString(36).substring(2, 10); // shorter readable code
        await logChannel.send(
            `Generated safety code to preserve data, code is before and after the data: ${code}\n\n`
        );
        await logChannel.send(`-------------------------------------------------------${code}\n `)

        const content = msg.content || '[No content]';

        const maxChunkSize = 1999

        const chunks = [];
        for (let i = 0; i < content.length; i += maxChunkSize) {
            chunks.push(content.slice(i, i + maxChunkSize));
        }

        for (let i = 0; i < chunks.length; i++) {
            const part = chunks[i];
            await logChannel.send(
                `${part}`
            );
        }
        
        await logChannel.send(`\n-------------------------------------------------------${code}`)

        return;
    } catch (e) {
        console.error(e);
        logChannel.send("Message too long!");
    }
});


client.on('channelDelete', async (channel) => { // logging
    const fetchedLogs = await channel.guild.fetchAuditLogs({
        limit: 1, // We only need the latest one
        type: AuditLogEvent.ChannelDelete, // We are interested in channel deletion events
    });

    // Get the first entry from the logs
    const deletionLog = fetchedLogs.entries.first()
    const executor = deletionLog?.executor || { username: 'Unknown', id: 'Unknown' };

    client.channels.cache.get(log_channel).send(
        `**Channel Deletion** \n` + 
        `Channel: <#${channel.id}> (${channel.id}) \n` + 
        `Deleted by: ${executor.username} (${executor.id})`)
})


client.on('channelCreate', async (channel) => { // logging
    const fetchedLogs = await channel.guild.fetchAuditLogs({
        limit: 1, // We only need the latest one
        type: AuditLogEvent.ChannelCreate, // We are interested in channel creation events
    });

    // Get the first entry from the logs
    const creationLog = fetchedLogs.entries.first()
    const executor = creationLog?.executor || { username: 'Unknown', id: 'Unknown' };

    client.channels.cache.get(log_channel).send(
        `**Channel Creation** \n` + 
        `Channel: <#${channel.id}> (${channel.id}) \n` + 
        `Created by: ${executor.username} (${executor.id})`)
})

client.login(token);
