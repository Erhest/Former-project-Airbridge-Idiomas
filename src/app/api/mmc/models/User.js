const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      min: 6,
    },
    money: {
      type: Number,
      required: true,
      default: 0
    }
  },
  { timestamps: true }
);

UserSchema.pre('save', async function(next){
  const hash = await bcrypt.hash(this.password, 14);
  this.password = hash;
  next(); 
});

const User = mongoose.model("User", UserSchema);

module.exports = User;