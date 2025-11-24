require("dotenv").config();
const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

const CHANNEL_ID = process.env.CHANNEL_ID;
const ROLE_ID = process.env.ROLE_ID;

client.once("ready", () => {
  console.log(`Bot listo como ${client.user.tag}`);
});

// El bot pone ☑ automáticamente cuando alguien mande mensaje en ese canal
client.on("messageCreate", (message) => {
  if (message.author.bot) return;
  if (message.channel.id !== CHANNEL_ID) return;

  message.react("☑");
});

// Cuando alguien reaccione ☑, se le da el rol y se le quita la reacción
client.on("messageReactionAdd", async (reaction, user) => {
  if (user.bot) return;

  if (reaction.message.channel.id !== CHANNEL_ID) return;

  if (reaction.emoji.name === "☑") {
    const member = reaction.message.guild.members.cache.get(user.id);
    await member.roles.add(ROLE_ID);
    await reaction.users.remove(user.id); // Quita la reacción
  }
});

client.login(process.env.TOKEN);
