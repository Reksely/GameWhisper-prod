const { EmbedBuilder } = require("discord.js");
const config = require("../../config.js");
const { TicTacToe } = require('../../discord-gamecord')

module.exports = {
  name: "tic_tac_toe",
  requires: [],
  execute(client, int) {
    new TicTacToe({
      message: int,
      slash_command: true,
      opponent: int.options.getUser('opponent'),
      embed: {
        title: 'Tic Tac Toe',
        overTitle: 'Game Over',
        color: '#5865F2',
      },
      oEmoji: '🔵',
      xEmoji: '❌',
      blankEmoji: '➖',
      oColor: 'PRIMARY',
      xColor: 'DANGER',
      waitMessage: 'Waiting for the opponent...',
      turnMessage: '{emoji} | Its now **{player}** turn!',
      askMessage: 'Hey {opponent}, {challenger} challenged you for a game of Tic Tac Toe!',
      cancelMessage: 'Looks like they refused to have a game of Tic Tac Toe. \:(',
      timeEndMessage: 'Since the opponent didnt answer, i dropped the game!',
      drawMessage: 'It was a draw!',
      winMessage: '{emoji} | **{player}** won the Game!',
      gameEndMessage: 'The game went unfinished :(',
    }).startGame();

  },
};
