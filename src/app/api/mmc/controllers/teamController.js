const express = require('express');
const router = express.Router();
const Team = require('../models/Team')

module.exports = function async() {
  router.get('/', async (req, res) => {
    const teams = await Team.find().limit(10)
    res.json({ info: 'funcionou', teams });
  });

  router.post('/', async (req, res) => {
    try {
      const newTeam = new Team({
        user: '6600e2c11acf6fc1c0b5f81f',
        name: 'tutis f.c.',
        description: 'Tutis Futebol Club',
        img: 'https://avatars.dicebear.com/api/human/1.svg'
      });
  
      const user = await newTeam.save();
      res.status(200).json({ newTeam });

    } catch(error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  return router;
};