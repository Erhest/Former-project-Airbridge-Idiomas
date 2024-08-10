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
    phoneVerified: {
      type: Boolean,
      default: false, 
    },
    cpf: {
      type: String,
      required: false,
    },
    birthday: {
      type: Date,
      required: false,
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
      default: ["classroom?course=en&level=b1&classs=1"], //Continuar onde parou
    }],
    plan: {
      type: String, // [ 'Basic', 'Basic +', 'Premiun']
      required: false,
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