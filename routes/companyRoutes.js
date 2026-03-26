import express from 'express'
import { postJob, getCompanyJobs, getCompanyJobApplicants } from '../controllers/jobController.js'
import { protectCompany } from '../middleware/authMiddleware.js'
import { loginCompany, registerCompany, getCompanyData } from '../controllers/companyController.js'

const companyRouter = express.Router()

// Auth
companyRouter.post('/register', registerCompany)
companyRouter.post('/login', loginCompany)
companyRouter.get('/data', protectCompany, getCompanyData)

// Job Management
companyRouter.post('/post-job', protectCompany, postJob)
companyRouter.get('/list-jobs', protectCompany, getCompanyJobs)
companyRouter.get('/applicants', protectCompany, getCompanyJobApplicants)

export default companyRouter