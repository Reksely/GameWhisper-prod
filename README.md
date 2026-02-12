# GameWhisper

A Discord bot that brings fun multiplayer games directly to your chats and groups. Challenge your friends to classic games like Chess, Connect Four, Uno, and more!

## Features

### Multiplayer Games
Play interactive games with friends in any Discord chat or group:

- **Chess** - Classic strategy board game
- **Checkers** - Traditional board game
- **Connect Four** - Connect 4 discs in a row to win
- **Tic Tac Toe** - Classic 3x3 grid game
- **Rock Paper Scissors** - Quick hand game
- **Uno** - Popular card game
- **Battleship** - Naval warfare strategy game

### Social & Fun Commands
- **8ball** - Ask the magic 8ball a question
- **AI** - Chat with an AI assistant
- **Truth** - Get random truth questions
- **Dare** - Get random dares
- **Random Truth/Dare** - Get a random truth or dare
- **Random Convo Question** - Get conversation starters
- **Ping** - Check the bot's latency

## Installation

### Prerequisites
- Node.js (v16 or higher)
- Discord Bot Token
- MongoDB database

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/GameWhisper.git
cd GameWhisper
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
DISCORD_TOKEN=your_discord_bot_token
OWNER_IDS=your_discord_user_id
MONGODB_URI=your_mongodb_connection_string
```

4. Start the bot:
```bash
node index.js
```

## Usage

All commands are slash commands. Simply type `/` in any Discord chat to see available commands.

### Example Commands

- `/chess` - Start a Chess game
- `/tic_tac_toe @opponent` - Challenge someone to Tic Tac Toe
- `/rock_paper_scissors @opponent` - Play RPS with a friend
- `/connect_four @opponent` - Start a Connect Four game
- `/uno` - Start an Uno game
- `/8ball question: Will I win?` - Ask the magic 8ball
- `/ai message: Hello!` - Chat with AI
- `/truth` - Get a truth question
- `/dare` - Get a dare

## Configuration

Edit `config.js` to customize:
- Embed colors for different commands
- Other bot settings

## Technologies Used

- **discord.js** - Discord API wrapper
- **discord-gamecord** - Game implementations
- **MongoDB/Mongoose** - Database
- **Express** - Web server
- **dotenv** - Environment variable management
- **nurmoai** - AI integration

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
