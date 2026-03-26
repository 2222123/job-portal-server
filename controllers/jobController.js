import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";

// Job Post cheyadam kosam
export const postJob = async (req, res) => {
    try {
        const { title, description, location, salary, level, category } = req.body;
        const { companyId } = req.body; 

        const newJob = new Job({
            title, description, location, salary, level, category, companyId,
            date: Date.now()
        });

        await newJob.save();
        res.json({ success: true, message: "Job Posted Successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Company posted jobs list kosam
export const getCompanyJobs = async (req, res) => {
    try {
        const { companyId } = req.body;
        const jobs = await Job.find({ companyId });
        res.json({ success: true, jobs: jobs || [] });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Applicants list view cheyadam kosam
export const getCompanyJobApplicants = async (req, res) => {
    try {
        const { companyId } = req.body;
        const applications = await JobApplication.find({ companyId })
            .populate('userId', 'name image resume')
            .populate('jobId', 'title location');
        res.json({ success: true, applications });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Home page lo jobs kanapadalante idi kachithamga undali
export const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate({ path: 'companyId', select: '-password' });
        res.json({ success: true, jobs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}