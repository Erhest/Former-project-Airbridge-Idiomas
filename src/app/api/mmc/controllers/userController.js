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
      res.status(200).json({ data: user });

    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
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