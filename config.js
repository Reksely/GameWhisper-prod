require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN, // string
  owners: process.env.OWNER_IDS.split(','), // array<string> (user ID)
  mongo: process.env.MONGODB_URI, // string

  embeds: {
    pingEmbedColour: "#74b9ff", //string (hex: 6 characters) - embed colour - /ping
    evalEmbedColour: "#74b9ff", //string (hex: 6 characters) - embed colour - /eval
  },
};
