const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const CourseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      min: 4,
    },
    descricao: {
      type: String,
      min: 4,
    },
    avatar: {
      type: String,
    },
    modules: {
      type: Array,
      default: [],
    },
    workload: {
      type: Number,
    },
    price: {
      type: Number,
    },
    status: {
      type: Boolean,
      default: true // Curso ativou ou não, visivel ou não
    },
  },
  { timestamps: true }
);


const Course = mongoose.model("Course", CourseSchema);

module.exports = Course;