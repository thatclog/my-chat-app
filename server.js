const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve the index.html file to visitors
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Listen for connections and messages
io.on('connection', (socket) => {
  console.log('A user connected');

  // When a message is received from a client, broadcast it to all clients
  socket.on('chat_message', (msg) => {
    io.emit('chat_message', msg);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});