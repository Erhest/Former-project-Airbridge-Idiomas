const express = require('express');
const router = express.Router();
const User = require('../models/User')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');
const authConfig = require('../../db/config.json')
const middlewares = require('../middlewares/auth')

function gerationToken(params = {}) {
  return jwt.sign(params, authConfig.secret, {
    expiresIn: 86400,
  });
};


module.exports = function async() {

  router.get('/', middlewares, async (req, res) => {
    const users = await User.find().limit(10)
    res.json({ info: 'funcionou', users });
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
      res.status(200).json(user);

    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  router.put('/update-user', async (req, res) => {
    try {
      // const userId = req.params.id; // Obter ID do usuário da URL
      const updatedData = req.body; // Dados atualizados do corpo da requisição
      const userId = req.body._id
      delete updatedData._id
      const user = await User.findByIdAndUpdate(userId, updatedData);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(200).json(user);
    } catch (updateError) {
      console.error("Error updating exercise:", updateError);
      return res.status(500).json({ error: "Error updating user" });
    }
  });

  router.put('/update-continue', async (req, res) => {
    try {
      // const userId = req.params.id; // Obter ID do usuário da URL
      const { cont } = req.body; // Dados atualizados do corpo da requisição
      const userId = req.body._id
      const user = await User.findByIdAndUpdate(userId, { $set: { [`continue.0`]: cont } }, { new: true });
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(200);
    } catch (error) {
      console.error("Error updating exercise:", error);
      return res.status(500).json({ error: "Error updating user" });
    }
  });

  router.post('/auth', async (req, res) => {
    try {
      const body = req.body
      let finded = false
      const filter = {
        $or: [
          { username: body.username },
          { email: body.username },
        ]
      }

      const user = await User.findOne(filter);
      if (user?.password ? comparingPasswords(body.password, user.password) : false) {
        finded = true
      } else if (user?.passwordGoogle ? comparingPasswords(body.password, user.passwordGoogle) : false) {
        finded = true
      }
      if (finded) {
        user.password = undefined
        user.passwordGoogle = undefined
        const token = gerationToken({ id: user._id })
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
  }

  return router;
};