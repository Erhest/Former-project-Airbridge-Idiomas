const express = require('express');
const router = express.Router();
const Course = require('../models/Course')
const Classroom = require('../models/Classroom')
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
      const courses = await Course.find(filter)
      res.status(200).json(courses);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }
  });

  router.get('/list-course/:id', async (req, res) => {
    try {
      const id = req.params.id
      const aggregationPipeline = [
        {
          $match: {
            course: new mongoose.Types.ObjectId(id),
            status: true
          }
        },
        {
          $lookup: {
            from: 'courses',
            localField: 'course',
            foreignField: '_id',
            as: 'courseDetails'
          }
        },
        {
          $unwind: '$courseDetails'
        },
        {
          $group: {
            _id: '$module',
            classrooms: {
              $push: {
                _id: '$_id',
                video: '$video',
                image: '$image',
                audio: '$audio',
                module: '$module',
                explanation: '$explanation',
                vocabulary: '$vocabulary',
                avatar: '$avatar',
                title: '$title',
                description: '$description',
                theme: '$theme',
                number: '$number',
                status: '$status'
              }
            },
            course: { $first: '$courseDetails' }
          }
        },
        {
          $group: {
            _id: '$course._id',
            course: { $first: '$course' },
            modules: {
              $push: {
                module: '$_id',
                classrooms: '$classrooms'
              }
            }
          }
        },
        {
          $project: {
            _id: 0,
            course: {
              _id: '$course._id',
              name: '$course.name',
              description: '$course.description',
              avatar: '$course.avatar',
              workload: '$course.workload'
            },
            modules: 1
          }
        }  
      ];

      const response = await Classroom.aggregate(aggregationPipeline).exec();
      // console.log(response[0])
      return res.status(200).json(response[0]); // Código de status HTTP deve ser um número.

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }

  });

  router.post('/attend-class', async (req, res) => {
    try {
      const body = req.body
      const filter = {course: body.course, module: body.module, status: true}

      const response = await Classroom.find(filter)
      console.log(response)

      return res.status(200).json(response);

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