import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/db.js'
import companyRouter from './routes/companyRoutes.js'
import userRouter from './routes/userRoutes.js'
import { getJobs } from './controllers/jobController.js' // Add this

const app = express()
app.use(express.json())
app.use(cors())

connectDB()

// Public Routes
app.get('/api/jobs', getJobs) // Home page listing kosam

// Private Routes
app.use('/api/company', companyRouter)
app.use('/api/users', userRouter)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))