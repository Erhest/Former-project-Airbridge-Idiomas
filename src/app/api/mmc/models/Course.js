const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { unique } = require("next/dist/build/utils");

const CourseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      min: 4,
    },
    description: {
      type: String,
    },
    avatar: {
      type: String,
    },
    modules: {
      type: Array,
      default: [],
    },
    workload: {
      type: Number, // carga horaria
    },
    price: {
      type: Array,
      default: [],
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