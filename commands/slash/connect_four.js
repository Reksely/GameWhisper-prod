const { EmbedBuilder } = require("discord.js");
const config = require("../../config.js");
const { Connect4 } = require("../../discord-gamecord");

module.exports = {
  name: "connect_four",
  requires: [],
  execute(client, int) {
    new Connect4({
      message: int,
      slash_command: true,
      opponent: int.options.getUser('opponent'),
      mbed: {
        title: 'Connect4 Game',
        statusTitle: 'Status',
        color: '#5865F2'
      },
      emojis: {
        board: '⚪',
        player1: '🔴',
        player2: '🟡'
      },
      mentionUser: true,
      timeoutTime: 60000,
      buttonStyle: 'PRIMARY',
      turnMessage: '{emoji} | Its turn of player **{player}**.',
      winMessage: '{emoji} | **{player}** won the Connect4 Game.',
      tieMessage: 'The Game tied! No one won the Game!',
      timeoutMessage: 'The Game went unfinished! No one won the Game!',
      playerOnlyMessage: 'Only {player} and {opponent} can use these buttons.'
    }).startGame();

  },
};
