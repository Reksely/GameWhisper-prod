const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const fs = require("fs");
const path = require("path");
const config = require("../../config.js");

module.exports = {
  name: "random_truth_dare",
  requires: [],
  async execute(client, int) {
    const getRandomLine = (filePath) => {
      const questions = fs.readFileSync(filePath, "utf-8").split("\n");
      return questions[Math.floor(Math.random() * questions.length)];
    };

    const sendEmbed = async (interaction, title, description, color) => {
      const embed = new EmbedBuilder()
        .setTitle(title)
        .setDescription(description)
        .setColor(color);

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("truth_button")
          .setLabel("Truth")
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId("dare_button")
          .setLabel("Dare")
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId("random_button")
          .setLabel("Random")
          .setStyle(ButtonStyle.Primary)
      );

      await interaction.reply({
        embeds: [embed],
        components: [row],
      });
    };

    const truthPath = path.resolve(__dirname, "../../txt_configs/truth.txt");
    const darePath = path.resolve(__dirname, "../../txt_configs/dare.txt");

    const isTruth = Math.random() > 0.5;
    const initialQuestion = getRandomLine(isTruth ? truthPath : darePath);
    const embedColor = config.embeds && config.embeds.pingEmbedColour ? config.embeds.pingEmbedColour : "#74b9ff";

    await sendEmbed(int, isTruth ? "Truth" : "Dare", initialQuestion, embedColor);

    const filter = (i) => (["truth_button", "dare_button", "random_button"].includes(i.customId)) && i.user.id === int.user.id;
    const collector = int.channel.createMessageComponentCollector({
      filter,
      time: 60000,
    });

    collector.on("collect", async (i) => {
      let newQuestion;
      let newTitle;

      if (i.customId === "truth_button") {
        newQuestion = getRandomLine(truthPath);
        newTitle = "Truth";
      } else if (i.customId === "dare_button") {
        newQuestion = getRandomLine(darePath);
        newTitle = "Dare";
      } else if (i.customId === "random_button") {
        const isNewTruth = Math.random() > 0.5;
        newQuestion = getRandomLine(isNewTruth ? truthPath : darePath);
        newTitle = isNewTruth ? "Truth" : "Dare";
      }

      const newEmbed = new EmbedBuilder()
        .setTitle(newTitle)
        .setDescription(newQuestion)
        .setColor(embedColor);

      await i.update({
        embeds: [newEmbed],
      });
    });

   
  },
};