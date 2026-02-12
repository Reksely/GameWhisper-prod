const fs = require("node:fs");

module.exports = async (client, int) => {
	

	if (int.isChatInputCommand()) {
		const cmd = client.commands.get(int.commandName);

		if (!cmd)
			return int.reply({
				ephemeral: true,
				content: "I couldn't find this command",
			});

		cmd.execute(client, int);
	}

	if (int.isAutocomplete()) {
		const cmd = client.commands.get(int.commandName);

		if (!cmd) return;

		cmd.autocomplete(client, int);
	}

	if (int.isMessageContextMenuCommand()) {
	

		const cmd = client.messageCommands.get(int.commandName);

		if (!cmd)
			return int.reply({
				ephemeral: true,
				content: "I couldn't find this command",
			});

		cmd.execute(client, int);
	}

	if (int.isUserContextMenuCommand()) {
		const cmd = client.userCommands.get(int.commandName);

		if (!cmd)
			return int.reply({
				ephemeral: true,
				content: "I couldn't find this command",
			});

		cmd.execute(client, int);
	}
};
