const express = require('express');
const router = express.Router();
const Stadium = require('../models/Stadium')

module.exports = function async() {
  router.get('/', async (req, res) => {
    const stadium = await Stadium.find().limit(10)
    res.json({ info: 'funcionou', stadium });
  });

  router.post('/', async (req, res) => {
    try {
      const newStadium = new Stadium({
        name: 'Rachadão Várzea',
        address: "Rio de Janeiro, RJ",
        rent: 50,
        profit: 1,
        capacity: 800
      });
  
      const stadium = await newStadium.save();
      res.status(200).json({ newStadium });

    } catch(error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  return router;
};