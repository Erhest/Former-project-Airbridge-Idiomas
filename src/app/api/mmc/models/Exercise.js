const mongoose = require("mongoose");

const ExerciseSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      require: true
    },
    question: { // varias versões da pergunta
      type: String,
      require: false,
    },
    response: { // varias versões da resposta
      type: Array,
      require: false,
      default: []
    },
    optionsButton: { // botões de opção de resposta
      type: Array,
      require: false,
      default: []
    },
    image: { // image
      type: String,
      require: false,
    },
    audio: { // audio
      type: String,
      require: false,
    },
    character: { // quem esta falando
      type: String,
      require: false,
    },
    module: { // modulo do curso
      type: String,
      require: false,
    },
    theme: { // tema do exercicio
      type: String,
      require: false,
    },
    test: { // pode ser usado na prova
      type: Boolean,
      default: false,
    },
    status: { // visivel
      type: Boolean,
      default: true,
    },
  }
);

module.exports = mongoose.model("Exercise", ExerciseSchema);