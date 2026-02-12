const { EmbedBuilder } = require("discord.js");
const config = require("../../config.js");

module.exports = {
  name: "ping",
  requires: [],
  async execute(client, int) {
    const embed = new EmbedBuilder()
      .setTitle("Pong!")
      .setDescription(`${client.ws.ping}ms`)
      .setColor(
        config.embeds && config.embeds.pingEmbedColour
          ? config.embeds.pingEmbedColour
          : "#74b9ff"
      );
    await int.reply({
      embeds: [embed],
    });

  },
};
