const { EmbedBuilder } = require("discord.js");
const { RockPaperScissors } = require("../../discord-gamecord");

module.exports = {
  name: "rock_paper_scissors",
  requires: [],
  execute(client, int) {
    new RockPaperScissors({
      message: int,
      slash_command: true,
      opponent: int.options.getUser("opponent"),
      embed: {
        title: "Rock Paper Scissors",
        color: "#5865F2",
        description: "Press a button below to make a choice.",
      },
      buttons: {
        rock: "Rock",
        paper: "Paper",
        scissors: "Scissors",
      },
      emojis: {
        rock: "🌑",
        paper: "📰",
        scissors: "✂️",
      },
      mentionUser: true,
      timeoutTime: 60000,
      buttonStyle: "PRIMARY",
      pickMessage: "You choose {emoji}.",
      winMessage: "**{player}** won the Game! Congratulations!",
      tieMessage: "The Game tied! No one won the Game!",
      timeoutMessage: "The Game went unfinished! No one won the Game!",
      playerOnlyMessage: "Only {player} and {opponent} can use these buttons.",
    }).startGame();
  },
};
