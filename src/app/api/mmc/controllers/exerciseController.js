const express = require('express');
const router = express.Router();
const Exercise = require('../models/Exercise')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');
const authConfig = require('../../db/config.json')
const middlewares = require('../middlewares/auth')
const mongoose = require('mongoose');

function gerationToken(params = {}) {
  return jwt.sign(params, authConfig.secret, {
    expiresIn: 86400,
  });
};


module.exports = function async() {

  router.get('/', async (req, res) => {
    try {
      const filter = {
        status: true
      }
      const exercise = await Exercise.find(filter)
      res.status(200).json(exercise);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }
  });

  router.get('/list-exercise/:id', async (req, res) => {
    try {
      const id = req.params.id
      const exercises = await Exercise.aggregate([
        { 
          $match: { 
            course: new mongoose.Types.ObjectId(id), status: true
          } 
        },
        {
          $group: {
            _id: '$module',
            exercises: {
              $push: {
                _id: '$_id',
                question: '$question',
                response: '$response',
                optionsButton: '$optionsButton',
                image: '$image',
                audio: '$audio',
                character: '$character',
                theme: '$theme',
                test: '$test',
                status: '$status',
              }
            }
          }
        },
        {
          $project: {
            module: '$_id',
            exercises: 1,
            _id: 0
          }
        }
      ]);
      console.log(exercises)

      return res.status(200).json(exercises);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }

  });

  
  router.post('/do-exercise', async (req, res) => {
    try {
      const body = req.body
      // delete fill['limit']
      let filter = {...body}
      filter['course'] = new mongoose.Types.ObjectId(filter['course'])
      delete filter['limit']

      const exercises = await Exercise.aggregate([
        { $match: filter },      // Filtra documentos com status == true
        { $sample: { size: body.limit } }          // Seleciona 10 documentos aleatórios
      ]);
      console.log(exercises)
      return res.status(200).json(exercises);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }
  });


  // router.post('/auth', async (req, res) => {
  //   try {
  //     const body = req.body
  //     let finded = false
  //     const filter = {
  //       $or: [
  //         { username: body.username },
  //         { email: body.username },
  //       ]
  //     }

  //     const user = await User.findOne(filter);
  //     if (user?.password ? comparingPasswords(body.password, user.password) : false) {
  //       finded = true
  //     } else if (user?.passwordGoogle ? comparingPasswords(body.password, user.passwordGoogle) : false) {
  //       finded = true
  //     }
  //     if (finded) {
  //       user.password = undefined
  //       user.passwordGoogle = undefined
  //       const token = gerationToken({ id: user._id })
  //       return res.status(200).json({ user, token });
  //     } else {
  //       return res.status(401).json({ msg: "Usuário desconhecido!" });
  //     }



  //   } catch (error) {
  //     console.log(error)
  //     res.status(500).json({ error: error });
  //   }

  // });

  return router;
};