import jwt from 'jsonwebtoken'
import User from '../models/User.js'

// 1. User Protection Middleware (Job apply chesetappudu idi kavali)
export const protectUser = async (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        return res.json({ success: false, message: 'Not authorized, login again' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = decoded.id; 
        next();
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// 2. Company Protection Middleware (Dashboard access kosam)
export const protectCompany = async (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        return res.json({ success: false, message: 'Not authorized, login again' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.body.companyId = decoded.id; 
        next();
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}