const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const config = require("../../config.js");
const { makeGameLink, getRandomRoom } = require("../../utils/buddyboard");
const capitalizeFirstLetter = require("../../utils/capitalizeFirstLetter")

const gameName = "battleship"

module.exports = {
  name: gameName,
  requires: [],
  async execute(client, int) {
    const room = getRandomRoom();
    let capitalizedGameName = capitalizeFirstLetter(gameName);

    const embed = new EmbedBuilder()
      .setTitle(`${capitalizedGameName} Room`)
      .setDescription(`<@${int.user.id}> has created a room of ${capitalizedGameName}.`)
      .setColor(config.embeds && config.embeds.pingEmbedColour ? config.embeds.pingEmbedColour : "#74b9ff");

    const { link } = makeGameLink(gameName, room);

    const row = new ActionRowBuilder()
      .addComponents(
        new ButtonBuilder()
          .setLabel("Join the Game!")
          .setStyle(ButtonStyle.Link)
          .setURL(link)
      );

    await int.reply({
      embeds: [embed],
      components: [row],
    });
  },
};