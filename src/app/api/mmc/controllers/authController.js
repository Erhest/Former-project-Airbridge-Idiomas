const express = require('express');
const router = express.Router();
const User = require('../models/User')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');
const authConfig = require('../../db/config.json')
const middlewares = require('../middlewares/auth')
const transporter = require('../../modules/mailer');
const { ObjectId } = require('mongodb');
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
    res.cookie('airbridgeuser', '', { maxAge: 0 });
    return res.status(200).json({ "mensagem": "Desconectado com sucesso!" });
  });

  router.post('/register', async (req, res) => {
    try {
      const body = req.body
      const newUser = new User({
        ...body
      });

      let user = await newUser.save();
      user = removePassWord(user)
      try {
        let link = `https://airbridge.com.br/confirm-email/`
        let hash = `${user?._id}${generateRandomString(15)}`.replaceAll("5", ".").replaceAll("e", "&")
        link += hash
        console.log(link)
        const mailContent = {
          subject: 'Bem-vindo(a) à Airbridge Idiomas!',
          text: `Olá ${user?.username}, Estamos muito felizes em recebê-lo(a) na Airbridge Idiomas! 🎉l. Para confirmar seu e-mail, por favor, clique no link: ${link}`,
          html: `<h1>Bem-vindo</h1><strong></strong>`
        }
        let token = {
          name: user?.username,
          link: link
        }
        await sendMail(user.email, mailContent, token, 'bemvindo')
      } catch (error) {
        console.log(error)
      }
      return res.status(200).json({ data: user });

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }

  });

  router.put('/update-password', async (req, res) => {
    try {
      // const userId = req.params.id; // Obter ID do usuário da URL
      const body = req.body; // Dados atualizados do corpo da requisição
      const userId = body._id.length > 24 ? body._id.slice(0, -15).replaceAll(".", "5").replaceAll("%26", "e").trim() : body._id
      delete body._id

      const hash = await bcrypt.hash(body.password, 14);
      let user = await User.findByIdAndUpdate(userId, { password: hash }, { new: true });
      if (!user)
        return res.status(404).json({ error: 'User not found' });
      try {
        const mailContent = {
          subject: 'Confirmação de Alteração de Senha',
          text: `Sua senha foi alterada com sucesso!`,
          html: `<h1>Bem-vindo</h1><strong></strong>`
        }
        let token = {
          name: user?.username,
          link: ""
        }
        await sendMail(user.email, mailContent, token, 'passwordupdate')
      } catch (error) {
        console.log(error)
      }
      user = removePassWord(user)
      return res.status(200).json(user);


    } catch (updateError) {
      console.error("Error updating exercise:", updateError);
      return res.status(500).json({ error: "Error updating password" });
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
      return res.status(500).json({ error: error });
    }

  });

  router.get('/forgot-password/:email', async (req, res) => {
    try {
      const email = req.params.email
      const filter = {
        $or: [
          { username: email },
          { email: email },
        ]
      }

      let user = await User.findOne(filter);
      if (user) {
        try {
          let link = `https://airbridge.com.br/new-password/`
          let hash = `${user?._id}${generateRandomString(15)}`.replaceAll("5", ".").replaceAll("e", "&")
          link += hash
          console.log(link)
          const mailContent = {
            subject: 'Solicitação de Redefinição de Senha',
            text: `Olá ${user?.username}, Recebemos uma solicitação para redefinir a senha da sua conta. Se você não fez essa solicitação, pode ignorar este e-mail. Para redefinir sua senha, por favor, clique no link: ${link}`,
            html: `<h1>Bem-vindo</h1><strong></strong>`
          }
          let token = {
            name: user?.username,
            link: link
          }
          await sendMail(user.email, mailContent, token, 'password')
        } catch (error) {
          console.log(error)
        }
        return res.status(200).json({ msg: "E-mail enviado com sucesso!" });
      } else {
        return res.status(401).json({ msg: "Usuário desconhecido!" });
      }

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }

  });

  router.get('/confirm-email/:id', async (req, res) => {
    try {
      const id = req.params.id
      const userId = id.slice(0, -15).replaceAll(".", "5").replaceAll("&", "e").replaceAll("%26", "e").trim()
      console.log(userId)
      await User.findByIdAndUpdate(userId, { emailVerified: true }, { new: true });
      return res.status(200).json({ msg: "E-mail verificado com sucesso!" });

    } catch (error) { 
      console.log(error)
      return res.status(500).json({ error: error });
    }

  });

  router.get('/verify-email/:id', async (req, res) => {
    try {
      const id = req.params.id
      // const userId = id.slice(0, -15).replaceAll(".", "5").replaceAll("&", "e").replaceAll("%26", "e").trim()
      let user = await User.findById(id);
      try {
        let link = `https://airbridge.com.br/confirm-email/`
        let hash = `${user?._id}${generateRandomString(15)}`.replaceAll("5", ".").replaceAll("e", "&")
        link += hash
        const mailContent = {
          subject: 'Confirme seu e-mail',
          text: `Olá ${user?.username}, Para confirmar seu e-mail, por favor, clique no link: ${link}`,
          html: `<h1>Bem-vindo</h1><strong></strong>`
        }
        let token = {
          name: user?.username,
          link: link
        }
        await sendMail(user.email, mailContent, token, 'verify')
      } catch (error) {
        console.log(error)
      }
      return res.status(200).json({ msg: "E-mail verificado com sucesso!" });

    } catch (error) { 
      console.log(error)
      return res.status(500).json({ error: error });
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

  function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      result += chars[randomIndex];
    }
    return result;
  }

  async function sendMail(receiver, mailContent, token, template) {
    const mail = await transporter.sendMail({
      from: "comercial@airbridge.com.br",
      to: `${receiver}`,
      subject: `"${mailContent.subject}"`,
      text: `${mailContent.text}`,
      //html: `${mailContent.html}`,
      template: template,
      context: {
        name: token.name,
        link: token.link
      },
    })
      .then(res => {
        console.log(res)
      })
      .catch(error => {
        console.log(error)
      })
  }

  return router;
};