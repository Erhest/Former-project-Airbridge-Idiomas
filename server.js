// server.js
require('dotenv').config()
const express = require('express');
const next = require('next');
const http = require('http');
const cors = require('cors');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

// const conectarAoMongoDB = require('./src/app/api/db/index'); // gabrielkaustchr sjK2zqpnNpIlOE3o
const db = require('./src/app/api/db/index')

const authRouter = require('./src/app/api/mmc/controllers/authController');
const userRouter = require('./src/app/api/mmc/controllers/userController');
const courseRouter = require('./src/app/api/mmc/controllers/courseController');
const exerciseRouter = require('./src/app/api/mmc/controllers/exerciseController');
const adminRouter = require('./src/app/api/mmc/controllers/adminController');
// const movimentacaoRoute = require('./src/app/api/mmc/controllers/movimentacaoController');
// const pixRoute = require('./src/app/api/mmc/controllers/cobrancaController');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();
const moment = require('moment');


app.prepare().then(() => {
  const server = express();
  // Habilita o CORS
  server.use(cors());
  server.use(cookieParser());

  // Use o body-parser para fazer o parsing do corpo da requisição
  server.use(bodyParser.json());
  server.use(bodyParser.urlencoded({ extended: true }));

  // Use o arquivo de rotas
  server.use('/api/auth', authRouter());
  server.use('/api/user', userRouter());
  server.use('/api/course', courseRouter());
  server.use('/api/exercise', exerciseRouter());
  server.use('/api/admin', adminRouter());
  // server.use('/api/movimentacao', movimentacaoRoute());
  // server.use('/api/pix', pixRoute());

  // Roteamento padrão Next.js
  server.all('*', (req, res) => {
    return handle(req, res);
  });

  const PORT = process.env.PORT || 3000;
  server.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});
