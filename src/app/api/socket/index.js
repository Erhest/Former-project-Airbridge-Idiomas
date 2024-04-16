// routes/socketRoute.js
const { Server } = require("socket.io");

module.exports = function (server) {
  const io = new Server(server);

  io.on("connection", (socket) => {
    console.log("Novo cliente conectado");

    socket.on("disconnect", () => {
      console.log("Cliente desconectado");
    });

    // Exemplo: lidar com uma mensagem recebida do cliente
    socket.on("mensagem", (data) => {
      console.log("Mensagem recebida:", data);

      function generateRandomNumber() {
        const randomNumber = Math.floor(Math.random() * 101);
        data.message =  randomNumber;
      }
      setInterval(generateRandomNumber, 10000);
      // Enviar a mensagem recebida de volta para todos os clientes conectados
      io.emit("mensagem", data);
    });
  });
};
