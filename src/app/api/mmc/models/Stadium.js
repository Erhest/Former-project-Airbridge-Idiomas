const mongoose = require("mongoose");

const StadiumSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
      min: 3,
    },
    address: {
      type: String,
      require: false,
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      require: false
    },
    rent: {
      type: Number,
      require: true,
      default: 150
    },
    profit: {
      type: Number,
      require: true,
      default: 1
    },
    capacity: {
      type: Number,
      require: true,
      default: 500
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Stadium", StadiumSchema);