import Job from "../models/Job.js"
import JobApplication from "../models/JobApplication.js"
import User from "../models/User.js"
import { v2 as cloudinary } from 'cloudinary'

// Get user data
export const getUserData = async (req, res) => {
    try {
        const userId = req.auth.userId 
        const user = await User.findOne({ clerkId: userId }) 

        if (!user) {
            return res.json({ success: false, message: 'User Not Found' })
        }
        res.json({ success: true, user })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Apply for a job
export const applyForJob = async (req, res) => {
    const { jobId } = req.body
    const userId = req.auth.userId
    try {
        const userData = await User.findOne({ clerkId: userId })
        
        // Check if already applied
        const isAlreadyApplied = await JobApplication.find({ jobId, userId: userData._id })
        
        if (isAlreadyApplied.length > 0) {
            return res.json({ success: false, message: 'Already Applied' })
        }

        const jobData = await Job.findById(jobId)
        if (!jobData) {
            return res.json({ success: false, message: 'Job Not Found' })
        }

        await JobApplication.create({
            companyId: jobData.companyId,
            userId: userData._id,
            jobId,
            date: Date.now()
        })
        res.json({ success: true, message: 'Applied Successfully' })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Get user applied applications
export const getUserJobApplications = async (req, res) => {
    try {
        const userData = await User.findOne({ clerkId: req.auth.userId })
        if (!userData) {
            return res.json({ success: false, message: 'User not found' })
        }

        const applications = await JobApplication.find({ userId: userData._id })
            .populate('companyId', 'name image')
            .populate('jobId', 'title location category level salary')
            .exec()
        res.json({ success: true, applications })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Update user profile (resume)
export const updateUserResume = async (req, res) => {
    try {
        const userId = req.auth.userId
        const resumeFile = req.file
        if (resumeFile) {
            const userData = await User.findOne({ clerkId: userId })
            const resumeUpload = await cloudinary.uploader.upload(resumeFile.path)
            await User.findByIdAndUpdate(userData._id, { resume: resumeUpload.secure_url })
            return res.json({ success: true, message: 'Resume Updated' })
        }
        res.json({ success: false, message: 'No file uploaded' })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}