const nodemailer = require('nodemailer');
const hbs = require('nodemailer-express-handlebars');
const path = require('path');

//require('../../src/modules/view/')
const SMPT_CONFIG = require('../db/config.json')

const transporter = nodemailer.createTransport({
  host: SMPT_CONFIG.host,
  port: SMPT_CONFIG.port,
  secure: false,
  service: SMPT_CONFIG.service,
  auth:{
      user: SMPT_CONFIG.user,
      pass: SMPT_CONFIG.pass,
  }
});

const handlebarsOptions = {
  viewEngine:{
    extName: ".html",
    partialsDir: path.resolve('./view'),
    defaultLayout: false
  },
  viewPath: path.resolve(__dirname+'/view'),
  extName: ".handlebars",
}

transporter.use('compile', hbs(handlebarsOptions))
/*transporter.use('compile', hbs({
    viewEngine: 'express-handlebars',
    viewPath: path.resolve(__dirname + '/view/'),
    extName: '.html'
}))*/

module.exports = transporter
