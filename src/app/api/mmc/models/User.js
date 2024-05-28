const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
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
    password: {
      type: String,
      min: 6,
    },
    passwordGoogle: {
      type: String,
      min: 6,
    },
    level: {
      type: Object,
      default: { en: ['B1']}, //B1, B2, B3, I1, I2, I3, A1, A2, A3
    },
    continue: {
      type: String,
      default: "B1 20", //Continuar onde parou
    },
    plan: {
      type: Boolean,
      default: false, //Gratuito
    },
  },
  { timestamps: true }
);

UserSchema.pre('save', async function (next) {
  const hash = await bcrypt.hash(this.password, 14);
  const hashGoogle = await bcrypt.hash(this.passwordGoogle, 14);
  this.password = hash;
  this.passwordGoogle = hashGoogle;
  next();
});

const User = mongoose.model("User", UserSchema);

module.exports = User;