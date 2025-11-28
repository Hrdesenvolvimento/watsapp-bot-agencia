const venom = require('venom-bot');

venom
  .create()
  .then((client) => start(client))
  .catch(console.error);

function start(client) {
  client.onMessage(async (msg) => {
    if (!msg.body) return;

    if (msg.body.toLowerCase().includes("oi")) {
      await client.sendText(msg.from, "Olá! Sou o assistente da Agência. Como posso ajudar?");
    }
  });
}
