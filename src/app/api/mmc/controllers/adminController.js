const express = require('express');
const router = express.Router();
const User = require('../models/User')
const Course = require('../models/Course')
const Exercise = require('../models/Exercise')
const Challenge = require('../models/Challenge')
const Classroom = require('../models/Classroom')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');
const authConfig = require('../../db/config.json')
const middlewares = require('../middlewares/auth')

module.exports = function async() {
  router.get('/', async (req, res) => {
    const authHeader = req.headers.authorization;
    id = getUserIdFromToken(authHeader.replace("Bearer ", ""))
    let user = await User.findById(id)
    user = removePassWord(user)
    return res.status(200).json(user);
  });

  router.post('/create-course', async (req, res) => {
    try {
      const body = req.body
      const newCourse = new Course({
        ...body
      });
      console.log(newCourse)
      const course = await newCourse.save();
      return res.status(200).json(course);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }
  });

  router.post('/create-exercise', async (req, res) => {
    try {
      const body = req.body
      const newExercise = new Exercise({
        ...body
      });
      console.log(newExercise)
      const exercise = await newExercise.save();
      return res.status(200).json(exercise);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }
  });

  router.post('/create-challenge', async (req, res) => {
    try {
      const body = req.body
      const newChallenge = new Challenge({
        ...body
      });
      console.log(newChallenge)
      const challenge = await newChallenge.save();
      return res.status(200).json(challenge);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }
  });

  router.post('/create-classroom', async (req, res) => {
    try {
      const body = req.body
      const newClassroom = new Classroom({
        ...body
      });
      console.log(newClassroom)
      const classroom = await newClassroom.save();
      return res.status(200).json(classroom);

    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: error });
    }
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

  router.post('/login', async (req, res) => {
    try {
      const body = req.body
      let finded = false
      const filter = {
        $or: [
          { username: body.username },
          { email: body.username },
        ]
      }

      let user = await User.findOne(filter);
      if (user?.password ? comparingPasswords(body.password, user.password) : false) {
        finded = true
      } else if (user?.passwordGoogle ? comparingPasswords(body.password, user.passwordGoogle) : false) {
        finded = true
      }
      if (finded) {
        user = removePassWord(user)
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
  };

  const gerationToken = (params = {}) => {
    return jwt.sign(params, authConfig.secret, {
      expiresIn: 86400,
    });
  };

  // Função para verificar e decodificar o token
  const getUserIdFromToken = (token) => {
    try {
      // Verifica e decodifica o token
      const decoded = jwt.verify(token, authConfig.secret);

      // Retorna o ID do usuário
      return decoded.id; // Certifique-se de que 'userId' é o nome do campo que contém o ID do usuário no payload do token
    } catch (err) {
      // Lida com o erro de verificação (token inválido, expirado, etc.)
      console.error('Erro ao verificar o token:', err);
      return null;
    }
  };

  const removePassWord = (user) => {
    user.password = undefined
    user.passwordGoogle = undefined
    return user
  }
  return router;
};