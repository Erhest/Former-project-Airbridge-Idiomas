const express = require('express');
const router = express.Router();
const User = require('../models/User')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');
const authConfig = require('../../db/config.json')
const middlewares = require('../middlewares/auth')
const { serialize } = require('cookie');

module.exports = function async() {
  router.get('/', async (req, res) => {
    // Obtenha o valor da cookie "airbridgeuser"
    const token = req.cookies.airbridgeuser
    if (!token)
      return res.status(401)
    id = getUserIdFromToken(token)
    let user = await User.findById(id)
    user = removePassWord(user)
    return res.status(200).json(user);
  });

  router.get('/logout', async (req, res) => {
    console.log('cheguei')
    res.cookie('airbridgeuser', '', { maxAge: 0 });
    return res.status(200).json({"mensagem": "Desconectado com sucesso!"});
  });

  router.post('/register', async (req, res) => {
    try {
      const body = req.body
      const newUser = new User({
        ...body
      });

      const user = await newUser.save();
      user.password = undefined
      user.passwordGoogle = undefined
      res.status(200).json({ data: user });

    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  router.post('/login', async (req, res) => {
    try {
      const body = req.body
      let finded = false
      const filter = {
        $or: [
          { username: body.username },
          { email: body.username },
        ]
      }

      let user = await User.findOne(filter);
      if (user?.password ? comparingPasswords(body.password, user.password) : false) {
        finded = true
      } else if (user?.passwordGoogle ? comparingPasswords(body.password, user.passwordGoogle) : false) {
        finded = true
      }
      if (finded) {
        user = removePassWord(user)
        const token = gerationToken({ id: user._id })
        res.setHeader('Set-Cookie', serialize('airbridgeuser', token, {
          httpOnly: false, // Evita acesso por JavaScript
          path: '/', // Define o caminho para o cookie
          maxAge: 60 * 60 * 24 * 7, // Validade em segundos (7 dia)
          sameSite: 'strict', // Restrige o envio de cookies entre origens
        }));
        res.setHeader('Cache-Control', 'no-cache');
        return res.status(200).json({ user, token });
      } else {
        return res.status(401).json({ msg: "Usuário desconhecido!" });
      }



    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  const comparingPasswords = async (test, hashedPassword) => {
    const isMatch = await bcrypt.compare(test, hashedPassword);
    return isMatch
  };

  const gerationToken = (params = {}) => {
    return jwt.sign(params, authConfig.secret, {
      expiresIn: 86400,
    });
  };

  // Função para verificar e decodificar o token
  const getUserIdFromToken = (token) => {
    try {
      // Verifica e decodifica o token
      const decoded = jwt.verify(token, authConfig.secret);

      // Retorna o ID do usuário
      return decoded.id; // Certifique-se de que 'userId' é o nome do campo que contém o ID do usuário no payload do token
    } catch (err) {
      // Lida com o erro de verificação (token inválido, expirado, etc.)
      console.error('Erro ao verificar o token:', err);
      return null;
    }
  };

  const removePassWord = (user) => {
    user.password = undefined
    user.passwordGoogle = undefined
    return user
  }
  return router;
};