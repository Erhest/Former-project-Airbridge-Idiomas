const express = require('express');
const router = express.Router();
const User = require('../models/User')

module.exports = function async() {
  router.get('/', async (req, res) => {
    const users = await User.find().limit(10)
    res.json({ info: 'funcionou', users });
  });

  router.post('/', async (req, res) => {
    try {
      const body = req.body
      console.log(body)
      return res.status(200).json({ body });
      const newUser = new User({
        email: "gabriel@email.com",
        password: "123456",
      });
  
      const user = await newUser.save();
      newUser.password = undefined
      res.status(200).json({ newUser });

    } catch(error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  return router;
};