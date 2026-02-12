const NurmoAI = require("nurmoai");
const { MessageActionRow, MessageButton, MessageEmbed } = require("discord.js");

// Generate one from https://nurmo.ai/ or better just use another provider
const nurmo = new NurmoAI({
  apiKey: 'nu-',
});

module.exports = {
  name: "ai",
  requires: [],

  async execute(client, int) {
    const question = int.options.getString("message");
    await int.deferReply(); // This defers the reply

    try {
      const answer = await nurmo.createCompletion({
        messages: [{ role: "user", content: question }],
        model: "nurmo-3",
        character: "E-girl Luna"
      });

      await int.editReply({ // Use editReply to send the deferred reply
        content: `> ${question}\n${answer}`,
      });
    } catch (error) {
      console.error(error);
      await int.editReply({ // Handle errors by editing the deferred reply
        content: "There was an error processing your request. Please try again later.",
      });
    }
  },
};