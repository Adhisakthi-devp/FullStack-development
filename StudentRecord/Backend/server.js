const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Student = require("./Student"); // no models folder

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/studentDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// ✅ Add new student
app.post("/students", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send({ message: "Student added successfully!", student });
});

// ✅ Get all students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.send(students);
});

// ✅ Get topper (highest total marks)
app.get("/students/topper", async (req, res) => {
  const topper = await Student.aggregate([
    {
      $project: {
        name: 1,
        roll_no: 1,
        course: 1,
        total: {
          $add: [
            "$marks.LIC", "$marks.Maths", "$marks.DataStructures",
            "$marks.OOPS", "$marks.CE", "$marks.MPMC"
          ]
        }
      }
    },
    { $sort: { total: -1 } },
    { $limit: 1 }
  ]);
  res.send(topper);
});

// ✅ Average marks for each subject
app.get("/students/average", async (req, res) => {
  const avg = await Student.aggregate([
    {
      $group: {
        _id: null,
        avgLIC: { $avg: "$marks.LIC" },
        avgMaths: { $avg: "$marks.Maths" },
        avgDS: { $avg: "$marks.DataStructures" },
        avgOOPS: { $avg: "$marks.OOPS" },
        avgCE: { $avg: "$marks.CE" },
        avgMPMC: { $avg: "$marks.MPMC" }
      }
    }
  ]);
  res.send(avg);
});

// ✅ Rank list (all students sorted by total)
app.get("/students/ranklist", async (req, res) => {
  const ranklist = await Student.aggregate([
    {
      $project: {
        name: 1,
        roll_no: 1,
        course: 1,
        total: {
          $add: [
            "$marks.LIC", "$marks.Maths", "$marks.DataStructures",
            "$marks.OOPS", "$marks.CE", "$marks.MPMC"
          ]
        }
      }
    },
    { $sort: { total: -1 } }
  ]);
  res.send(ranklist);
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
