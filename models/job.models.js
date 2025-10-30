const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    company: {
      type: String,
      required: true
    },
    location:{
      type: String,
      required: true
    },
    salary:{
      type: Number,
      required: true
    },
    jobType:{
      type: String,
      enum: ["Full-time (On-site)", "Part-time (On-site)", "Full-time (Remote)", "Part-time (Remote)"],
      required: true
    },
    jobDescription:{
      type: String,
      required: true
    },
    jobQualification:{
      type: String,
      required: true
    }
  }, {
    timestamps: true
});

const Job = mongoose.model("Job", JobSchema);

module.exports = Job;