import { Router } from "express";
import {
    getUserById,
    getUsers,
    updatePassword,
    updateUser,
    deactivateUser
} from "./user.controller.js";
import { validateJWT } from "../middleware/validate-jwt.js"
import { hasRoles } from "../middleware/validate-roles.js"

const router = Router();

// Ver mi perfil (requiere token)
router.get("/profile", validateJWT, getUserById);

// Obtener todos los usuarios (solo admin)
router.get("/users", validateJWT, hasRoles("ADMIN_ROLE"), getUsers);

// Actualizar mi perfil (requiere token)
router.put("/update", validateJWT, updateUser);

// Actualizar contraseña (requiere token)
router.put("/updatePassword", validateJWT, updatePassword);

// Desactivar mi cuenta (requiere token)
router.put("/deactivate", validateJWT, deactivateUser);

export default router;
