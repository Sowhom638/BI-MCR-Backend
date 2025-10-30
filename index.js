const express = require("express");
const app = express();
// const fs = require("fs");
require("dotenv").config();
app.use(express.json());

const { initializeDatabase } = require("./db/db.connect");
const Job = require("./models/job.models")

initializeDatabase();
// const jsonData  = fs.readFileSync("jobs.json", "utf-8");
// const jobsData = JSON.parse(jsonData);

/* async function seedData(){
  try {
    for (const jobData of jobsData){
      const newJob = new Job({
        title: jobData.title,
        company: jobData.company,
        location: jobData.location,
        salary: jobData.salary,
        jobType: jobData.jobType,
        jobDescription: jobData.jobDescription,
        jobQualification: jobData.jobQualification,
      });
      await newJob.save();
    }
  } catch (error) {
    console.log("Error while seeding job data", error);
    
  }
}
seedData(); */

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

async function createJob(newJob) {
  try {
    const job = new Job(newJob)
    const saveJob = await job.save()
    return saveJob;
  } catch (error) {
    throw error
  }
}
app.post("/jobs", async (req, res) => {
    try {
        const savedJob = await createJob(req.body)
        res.status(201).json({ message: "Job added successfully.", job: savedJob })
    } catch (error) {
        res.status(500).json({ error: "Failed to add Job" })
    }
})

async function readJobById(jobId){
  try {
    const job = await Job.findById(jobId);
    return job;
    
  } catch (error) {
    throw error;
  }
}
app.get("/jobs/:id",async (req, res)=>{
  try {
    const job = await readJobById(req.params.id);
  if(job){
    res.status(200).json({ message: "Job data founded successfully.", job});
  }else{
res.status(404).json({ error: "Job not Found." });
  }
  } catch (err) {
    res.status(400).json({ error: "Error while finding Job" });
  }
})

async function readAllJobs(){
  try {
    const jobs = await Job.find();
    return jobs;
    
  } catch (error) {
    throw error;
  }
}
app.get("/jobs",async (req, res)=>{
  try {
    const jobs = await readAllJobs();
  if(jobs.length > 0){
    res.status(200).json({ message: "Job data founded successfully.", jobs});
  }else{
res.status(404).json({ error: "Job not Found." });
  }
  } catch (err) {
    res.status(400).json({ error: "Error while finding Job" });
  }
})


async function updateJob(jobId, dataToUpdate) {
    try {
        const updatedJob = await Job.findByIdAndUpdate(jobId, dataToUpdate, {
            new: true,
        });
        return updatedJob;
    } catch (error) {
        console.log("Error in updating Job rating", error);
    }
}
app.post("/jobs/:id", async (req, res) => {
    try {
        const updatedJob = await updateJob(req.params.id, req.body);
        if (updatedJob) {
            res.status(200).json({ message: "Job updated successfully.", updatedJob });
        } else {
            res.status(404).json({ error: "Job not found." });
        }
    } catch (error) {
        res.status(500).json({ error: "failed to update Job." });
    }
});

async function deleteJob(jobId) {
    try {
        const deletedJob = await Job.findByIdAndDelete(jobId);
        return deletedJob;
    } catch (error) {
        console.log(error);
    }
}
app.delete("/jobs/:id", async (req, res) => {
    try {
        const deletedJob = await deleteJob(req.params.id);
        if (deletedJob) {
            res.status(200).json({ message: "Job deleted successfully." });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to delete Job." });
    }
});


const PORT = process.env.PORT;
app.listen(PORT, ()=>{
  console.log(`server is running on port ${PORT}`);
})