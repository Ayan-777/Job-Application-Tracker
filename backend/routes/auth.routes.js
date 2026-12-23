import { register,login,updateResume,getMe,forgotPassword } from '../controllers/auth.controller.js';
import express from 'express';
import { authMiddleWare } from '../middleware/auth.middleware.js';

const router = express.Router();


router.post('/register', register);
router.post('/login', login);
router.put('/resume', authMiddleWare, updateResume);
router.get('/me', authMiddleWare, getMe);
router.post('/forgot-password',  forgotPassword)

export default router;