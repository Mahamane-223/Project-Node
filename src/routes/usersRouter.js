import { Router } from "express";
import * as userController from "../controllers/usersControllers.js";
import authenticate from "../middlewares/authenticate.js";

const router = Router();

router.get("/", userController.getAllusers);
router.get("/users/:id", userController.getUserById);
router.post("/users", userController.createUser);
router.put("/update/:id", authenticate, userController.updateUser);
router.delete("/delete/:id", authenticate, userController.deleteUser);

export default router;