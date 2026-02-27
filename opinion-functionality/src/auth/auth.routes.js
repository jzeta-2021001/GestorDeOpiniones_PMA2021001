import { Router } from "express"
import { register, login } from "./auth.controller.js"
import { registerValidator, assignClientRole, loginValidator } from "../middleware/user-validator.js"

const router = Router();

router.post("/register", registerValidator, assignClientRole, register);
router.post("/login", loginValidator, login);

export default router;
