const mongoose = require('mongoose');

const URI = 'mongodb+srv://gabrielkaustchr:sjK2zqpnNpIlOE3o@fut.58sxtdu.mongodb.net/'

module.exports = mongoose.connect(
  URI,
  {
    // useNewUrlParser: true,
    // useUnifiedTopology: true,
    bufferCommands: false, // Desativa o buffering de comandos
    serverSelectionTimeoutMS: 5000, // Tempo limite de seleção do servidor
    socketTimeoutMS: 45000, // Tempo limite do socket 
    dbName: 'rachafc'
  }
)
  .then(() => console.log('connected'))
  .catch(e => console.log(e));

