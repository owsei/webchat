const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8081 });

wss.on('connection', ws => {
  console.log('Cliente conectado');

  ws.on('message', message => {
    const { usuario, mensaje } = JSON.parse(message);
    console.log(`📨 ${usuario}: ${mensaje}`);

    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`👤 ${usuario}: ${mensaje}`);
      }
    });
  });

  ws.on('close', () => {
    console.log('Cliente desconectado');
  });

  ws.send('¡Conexión establecida!');
});
