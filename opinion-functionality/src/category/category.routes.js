import { Router } from "express"
import { createCategory, getCategories, updateCategory, deleteCategory } from "./category.controller.js"
import { validateJWT } from "../middleware/validate-jwt.js"
import { hasRoles } from "../middleware/validate-roles.js"
import { body, param } from "express-validator"
import { handleErrors } from "../middleware/handle-erros.js"

const router = Router();

const categoryValidator = [
    body("titulo").notEmpty().withMessage("El título es requerido"),
    body("contenido").notEmpty().withMessage("El contenido es requerido"),
    handleErrors
];

// Listar categorías (público)
router.get("/", getCategories);

// Crear categoría (solo admin)
router.post("/", validateJWT, hasRoles("ADMIN_ROLE"), categoryValidator, createCategory);

// Actualizar categoría (solo admin)
router.put("/:id", validateJWT, hasRoles("ADMIN_ROLE"), [
    param("id").isMongoId().withMessage("ID inválido"),
    handleErrors
], updateCategory);

// Desactivar categoría (solo admin)
router.delete("/:id", validateJWT, hasRoles("ADMIN_ROLE"), [
    param("id").isMongoId().withMessage("ID inválido"),
    handleErrors
], deleteCategory);

export default router;
