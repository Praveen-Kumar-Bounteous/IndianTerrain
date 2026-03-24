import { Router } from 'express';
import { loginController, logoutController, signupController } from './auth.controller.js';
import { protect } from '../../middleware/protect.js';


const authRoutes = Router();

authRoutes.post("/signup", signupController);
authRoutes.post("/login", loginController);
authRoutes.post("/logout", protect, logoutController);

export default authRoutes;