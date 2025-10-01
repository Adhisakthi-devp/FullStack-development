const mongoose = require("mongoose");

// Schema for student
const studentSchema = new mongoose.Schema({
  roll_no: Number,
  name: String,
  course: String,
  marks: {
    LIC: Number,
    Maths: Number,
    DataStructures: Number,
    OOPS: Number,
    CE: Number,
    MPMC: Number
  }
});

// Export model
module.exports = mongoose.model("Student", studentSchema);
