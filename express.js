const express = require("express");

function startServer(client) {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.get("/", (req, res) => {
    res.send("Hello World!");
  });

  app.get("/status", (req, res) => {
    res.json({
      status: "running",
      clientStatus: client.user ? "connected" : "disconnected",
    });
  });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = {
  startServer,
};