import express from 'express'
import { getUserData, applyForJob } from '../controllers/userController.js'
import { protectUser } from '../middleware/authMiddleware.js'

const userRouter = express.Router()

// Get User Data Route
userRouter.get('/user', protectUser, getUserData)

// Apply for Job Route
userRouter.post('/apply', protectUser, applyForJob)

export default userRouter