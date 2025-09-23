import express from 'express';
import { getMe, loginController, registerController } from '../controllers/authController.js';
import { isAuthenticated } from "../middlewares/authMiddleware.js";

const router = express.Router(); 

router.post('/register', registerController);
router.post('/login', loginController);
router.post('/me', isAuthenticated, getMe);

export const authRouter = router;
