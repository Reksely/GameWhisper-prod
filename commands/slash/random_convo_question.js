const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const fs = require("fs");
const path = require("path");
const config = require("../../config.js");

module.exports = {
  name: "random_convo_question",
  requires: [],
  async execute(client, int) {
    const filePath = path.resolve(__dirname, "../../txt_configs/neverhaveiever.txt");
    const questions = fs.readFileSync(filePath, "utf-8").split("\n");
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];

    const embed = new EmbedBuilder()
      .setTitle(randomQuestion)
      .setColor(
        config.embeds && config.embeds.pingEmbedColour
          ? config.embeds.pingEmbedColour
          : "#74b9ff"
      );

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("random_question_button")
        .setLabel("Random Question")
        .setStyle(ButtonStyle.Primary)
    );

    const isHidden = int.options.getBoolean("is_hidden") || false;

    await int.reply({
      embeds: [embed],
      components: [row],
      ephemeral: isHidden
    });

    const filter = (i) => i.customId === "random_question_button" && i.user.id === int.user.id;
    const collector = int.channel.createMessageComponentCollector({
      filter,
      time: 60000,
    });

    collector.on("collect", async (i) => {
      if (i.customId === "random_question_button") {
        const newRandomQuestion = questions[Math.floor(Math.random() * questions.length)];
        const newEmbed = new EmbedBuilder()
          .setTitle("Never Have I Ever")
          .setDescription(newRandomQuestion)
          .setColor(
            config.embeds && config.embeds.pingEmbedColour
              ? config.embeds.pingEmbedColour
              : "#74b9ff"
          );

        await i.update({
          embeds: [newEmbed],
        });
      }
    });
  },
};