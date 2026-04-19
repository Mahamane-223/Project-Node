import { Router } from "express";
import * as authController from "../controllers/authControllers.js";
import authenticate from "../middlewares/authenticate.js";

const router = Router();

router.post('/login', authController.login);
router.post('/register', authController.register);
router.get('/me', authenticate, authController.myProfile);

export default router;