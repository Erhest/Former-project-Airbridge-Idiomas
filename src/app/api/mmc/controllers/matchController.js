const express = require('express');
const router = express.Router();
const Match = require('../models/Match')
const User = require('../models/User')
const Team = require('../models/Team')

let allTeams = []

module.exports = function async(movesServer) {
  router.get('/', async (req, res) => {
    let match = await Match.find().limit(10)
    res.json({ info: 'funcionou', match });
  });

  router.get('/:id', async (req, res) => {
    try {
      const { id } = req.params
      let match = await Match.findById(id).populate('Stadium')
      match = await returnMatchWithTeams(match)
      return res.json({ info: 'funcionou', match });
    } catch (error) {
      console.log(error)
      return res.status(500).json({ error })
    }

  });

  router.post('/', async (req, res) => {
    try {
      const { datetime } = req.body
      const newMatch = new Match({
        homeTeam: '6600e3a3f655637bf9c3487d',
        visitingTeam: '6600e2f91acf6fc1c0b5f821',
        datetime: new Date(datetime),
        Stadium: '6600ea7f56d14d561dd0ddfc',
        capacity: 120,
      });

      const match = await newMatch.save();
      res.status(200).json({ newMatch });

    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  const getAllTeams = async () => {
    const teams = await Team.find()
    return allTeams = teams
  }

  const returnMatchWithTeams = async (match) => {
    if (allTeams.length <= 0)
      await getAllTeams()
    allTeams.map((team) => {
      if (team._id.toString() == match.homeTeam.toString())
        match.homeTeam = team
      else if (team._id.toString() == match.visitingTeam.toString())
        match.visitingTeam = team
    })
    return match
  }

  return router;
};