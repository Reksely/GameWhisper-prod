const {
  Client,
  GatewayIntentBits,
  Partials,
  Collection,
} = require("discord.js");
const fs = require("node:fs");
const startMongo = require(`${__dirname}/mongo/start.js`);
const startServer = require(`${__dirname}/express.js`).startServer;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildEmojisAndStickers,
    GatewayIntentBits.GuildIntegrations,
    GatewayIntentBits.GuildWebhooks,
    GatewayIntentBits.GuildInvites,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildScheduledEvents,
    GatewayIntentBits.AutoModerationConfiguration,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.DirectMessageReactions,
  ],
  partials: [
    Partials.Channel,
    Partials.Reaction,
    Partials.Message,
    Partials.User,
  ],
});

client.config = require(`${__dirname}/config.js`);
client.commands = new Collection();
client.messageCommands = new Collection();
client.userCommands = new Collection();
client.mongo = require(`${__dirname}/mongo/schemas.js`);

const events = fs
  .readdirSync(`${__dirname}/events`)
  .filter((file) => file.endsWith(".js"));

const commandDirs = ["slash"];


for (const dir of commandDirs) {
  const commands = fs
    .readdirSync(`${__dirname}/commands/${dir}`)
    .filter((file) => file.endsWith(".js"));

  for (const command of commands) {
    const commandData = require(`${__dirname}/commands/${dir}/${command}`);


    switch (dir) {
      case "slash":
        client.commands.set(commandData.name, commandData);
        break;
    }

    console.log(`Loaded the ${dir} command "${command.split(".")[0]}"`);
  }
}

for (const event of events) {
  const eventData = require(`${__dirname}/events/${event}`);

  client.on(event.split(".")[0], eventData.bind(null, client));

  console.log(`Loaded the event "${event.split(".")[0]}"`);
}

client.login(client.config.token);

startServer()
/*
  startMongo(client);
*/


process.on('uncaughtException', function (err) {
  console.log('Caught exception: ', err);
});
