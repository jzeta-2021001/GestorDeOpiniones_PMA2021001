import { Router } from "express"
import { register, login } from "./auth.controller.js"
import { registerValidator, assignClientRole } from "../middleware/user-validator.js"

const router = Router();

router.post("/register", registerValidator, assignClientRole, register);
router.post("/login", login);

export default router;
