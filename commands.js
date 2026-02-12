const {
  ApplicationCommandType,
  ApplicationCommandOptionType,
} = require("discord.js");
const config = require("./config.js");
const { autocomplete } = require("./config.js");

module.exports = [
  // slash commands
 
  {
    name: "8ball",
    description: "Ask a question to the 8ball",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
      {
        name: "question",
        type: ApplicationCommandOptionType.String,
        description: "Ask a question",
        required: true,
        max_length: 1900,
      },
    ],
  },
  {
    name: "tic_tac_toe",
    description: "Play Tic Tac Toe",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
      {
        name: "opponent",
        type: ApplicationCommandOptionType.User,
        description: "Your opponent",
        required: true,
      },
    ],
  },
  {
    name: "rock_paper_scissors",
    description: "Play Rock Paper Scissors",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
      {
        name: "opponent",
        type: ApplicationCommandOptionType.User,
        description: "Your opponent",
        required: true,
      },
    ],
  },
  {
    name: "connect_four",
    description: "Play Connect4 Game",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
      {
        name: "opponent",
        type: ApplicationCommandOptionType.User,
        description: "Your opponent",
        required: true,
      },
    ],
  },
  {
    name: "uno",
    description: "Start a game of Uno",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
    ],
  },
  {
    name: "chess",
    description: "Start a game of Chess",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
    ],
  },
  {
    name: "checkers",
    description: "Start a game of Checkers",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
    ],
  },
  {
    name: "battleship",
    description: "Start a game of Battleship",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
    ],
  },
  {
    name: "random_convo_question",
    description: "Random conversation question",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
      {
        name: "is_hidden",
        type: ApplicationCommandOptionType.Boolean,
        description: "Whether the answer should be hidden",
        required: true,
        default: false,
      }
    ],
  },
  {
    name: "truth",
    description: "Gives a random question that has to be answered truthfully",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [],
  },
  {
    name: "dare",
    description: "Gives a dare that has to be completed",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [],
  },
  {
    name: "random_truth_dare",
    description: "Gives a random question from dare or truth",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [],
  },
  {
    name: "ai",
    description: "Ask egirl AI a questions",
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
      {
        name: "message",
        type: ApplicationCommandOptionType.String,
        description: "Ask a question",
        required: true,
        max_length: 1900,
      },
    ],
  },

  {
    name: "ping",
    description: "Pong! View the bot's latency",
    type: ApplicationCommandType.String,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
  },


];
