const mongoose = require("mongoose");

const ChallengeSchema = new mongoose.Schema(
  {
    visibleIn: { // Qual dia do challenge
      type: Date,
      require: true,
    },
    question: { // varias versões da pergunta
      type: Array,
      require: false,
      default: []
    },
    response: { // varias versões da resposta
      type: Array,
      require: false,
      default: []
    },
    image: { // image
      type: Array,
      require: false,
      default: []
    },
    video: { // video
      type: Array,
      require: false,
      default: []
    },
    audio: { // audio
      type: Array,
      require: false,
      default: []
    },
    character: { // quem esta falando
      type: String,
      require: false,
    },
    points: { // pontuação
      type: Number,
      default: 50,
    },
    timer: { // quem esta falando
      type: Number,
      default: 120,
    },
  }
);

module.exports = mongoose.model("Challenge", ChallengeSchema);