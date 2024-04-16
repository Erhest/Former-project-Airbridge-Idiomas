const mongoose = require("mongoose");

const MatchSchema = new mongoose.Schema(
  {
    homeTeam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      require: true
    },
    visitingTeam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      require: true
    },
    startedIn: {
      type: Date,
      require: false
    },
    datetime: {
      type: Date,
      require: true
    },
    Stadium: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Stadium',
      require: true
    },
    capacity: {
      type: Number,
      require: true,
      default: 0
    },
    interval: {
      type: Object,
      require: false,
      default: {interval: false, endOfInterval: false}
    },
    report: {
      type: Object,
      require: false,
    },
    moves: {
      type: Object,
      require: false,
    },
    result: {
      type: Array,
      require: false,
      default: [0, 0]
    },
    gameOver: {
      type: Boolean,
      require: false,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Match", MatchSchema);