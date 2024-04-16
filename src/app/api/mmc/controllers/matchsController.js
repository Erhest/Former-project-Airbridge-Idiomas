const express = require('express');
const router = express.Router();
const Match = require('../models/Match')
const Team = require('../models/Team')
const moment = require('moment')
const options = { populate: { path: 'fooo', options: { strictPopulate: false } }, option: { strictPopulate: false }, }
const minutesBefore = 20
const minutesAfter = 60
let allTeams = []

module.exports = function async(movesServer) {

  router.get('/', async (req, res) => {
    // const matchs = await Match.find().limit(10)
    const [closed, scheduled, live] = await Promise.all([gamesEndedToday(), gamesStartToday(), gamesLive()])
    res.json({ info: 'funcionou', closed: closed, scheduled: scheduled, live: live });
  });

  router.get('/live', async (req, res) => {
    let now = new Date()
    const before = new Date(Date.now() - (1000 * minutesBefore * 60));
    const after = new Date(Date.now() + (1000 * minutesAfter * 60));
    let matchs = await Match.find({ gameOver: false, datetime: { $gt: now, $lt: after } }).populate('Stadium')
    matchs = await returnMatchWithTeams(matchs)
    res.json({ info: 'funcionou', matchs });
  });

  router.post('/', async (req, res) => {
    try {
      res.status(200).json({});
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
    }

  });

  const getTeam = async (id) => {
    return await Team.findById(id)
  }

  const getAllTeams = async () => {
    console.log('fetching')
    const teams = await Team.find()
    return allTeams = teams
  }

  const gamesLive = async () => {
    const before = new Date(Date.now() - (1000 * minutesBefore * 60));
    const after = new Date(Date.now() + (1000 * minutesAfter * 60));
    let matchs = await Match.find({ gameOver: false, datetime: { $gt: before, $lt: after } }).populate('Stadium')
    return matchs = await returnMatchWithTeams(matchs)

  }

  const gamesEndedToday = async (limit = 15) => {
    const now = new Date(Date.now());
    let matchs = await Match.find({ gameOver: true, datetime: { $lt: now } }).populate('Stadium').limit(limit)
    return matchs = await returnMatchWithTeams(matchs)
  }

  const gamesStartToday = async (limit = 15) => {
    const now = new Date(Date.now() + (1000 * (minutesBefore + 1) * 60));
    let matchs = await Match.find({ gameOver: false, datetime: { $gt: now} }).populate('Stadium').limit(limit)
    return matchs = await returnMatchWithTeams(matchs)
  }

  const returnMatchWithTeams = async (matchs) => {
    if (allTeams.length <= 0)
      await getAllTeams()
    for (let i = 0; i < matchs.length; i++) {
      allTeams.map((team) => {
        if (team._id.toString() == matchs[i].homeTeam.toString())
          matchs[i].homeTeam = team
        else if (team._id.toString() == matchs[i].visitingTeam.toString())
          matchs[i].visitingTeam = team
      })
    }
    
    return matchs
  }
  return router;
};