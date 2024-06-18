const express = require('express');
const router = express.Router();
const Course = require('../models/Course')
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
    try {
      const filter = {
        status: true
      }
      const course = await Course.find(filter)
      res.status(200).json(course);

    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
    }
  });

  router.post('/create', async (req, res) => {
    try {
      const body = req.body
      const newCourse = new Course({
        ...body
      });

      const course = await newCourse.save();
      res.status(200).json(course);

    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error });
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