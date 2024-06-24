const { Description } = require("@mui/icons-material");
const mongoose = require("mongoose");

const ClassroomSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      require: true
    },
    video: { // varias versões da pergunta
      type: String,
      require: false,
    },
    image: { // imagens
      type: Array,
      require: false,
      default: []
    },
    audio: { // audio explicação
      type: Array,
      require: false,
      default: []
    },
    module: { // varias versões da pergunta
      type: String,
      require: false,
    },
    explanation: { // explicação 
      type: Array,
      require: false,
      default: []
    },
    vocabulary: { // vocabulario da aula
      type: Array,
      require: false,
      default: []
    },
    avatar: { // image
      type: String,
      require: false,
    },
    title: { // titulo da aula
      type: String,
      require: false,
    },
    description: { // descrição da aula
      type: String,
      require: false,
    },
    theme: { // tema da aula
      type: String,
      require: false,
    },
    number: { // numero da aula 1 , 2, 3
      type: Number,
      default: false,
    },
    status: { // visible
      type: Boolean,
      default: true,
    },
  }
);

module.exports = mongoose.model("Classroom", ClassroomSchema);