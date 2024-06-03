const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      min: 4,
    },
    avatar: {
      type: String,
    },
    username: {
      type: String,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    emailVerified: {
      type: Boolean,
      default: false, 
    },
    phone: {
      type: String,
      required: false,
    },
    password: {
      type: String,
      min: 6,
    },
    passwordGoogle: {
      type: String,
      min: 6,
    },
    course: [{
      type: Array,
      default: [{course: 'en', info: [{level: 'B1', completed: '', grade: 0, testeDate: '', approved: false}], status: false}], //finalizou o curso = false
    }],
    continue: [{
      type: Array,
      default: [{course: 'en', level: 'B1', classroom: '1'}], //Continuar onde parou
    }],
    plan: {
      type: Boolean,
      default: false, //Gratuito
    },
  },
  { timestamps: true }
);

UserSchema.pre('save', async function (next) {
  if(this.password){
    const hash = await bcrypt.hash(this.password, 14);
    this.password = hash;
  }
  if(this.passwordGoogle){
    const hashGoogle = await bcrypt.hash(this.passwordGoogle, 14);
    this.passwordGoogle = hashGoogle;
  }
  next();
});

const User = mongoose.model("User", UserSchema);

module.exports = User;