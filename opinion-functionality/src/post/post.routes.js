import { Router } from "express";
import { createPost, getPosts, getPostById, updatePost, deletePost } from "./post.controller.js";
import { validateJWT } from "../middleware/validate-jwt.js";
import { body, param } from "express-validator";
import { handleErrors } from "../middleware/handle-erros.js";

const router = Router();

const postValidator = [
    body("titulo").notEmpty().withMessage("El título es requerido"),
    body("categoria").notEmpty().withMessage("La categoría es requerida").isMongoId().withMessage("ID de categoría inválido"),
    body("contenido").notEmpty().withMessage("El contenido es requerido"),
    handleErrors
];

// Crear post (autenticado)
router.post("/", validateJWT, postValidator, createPost);

// Listar posts (público)
router.get("/", getPosts);

// Obtener post por ID (público)
router.get("/:id", [
    param("id").isMongoId().withMessage("ID inválido"),
    handleErrors
], getPostById);

// Editar post (solo autor)
router.put("/:id", validateJWT, [
    param("id").isMongoId().withMessage("ID inválido"),
    body("titulo").optional().notEmpty().withMessage("El título no puede estar vacío"),
    body("contenido").optional().notEmpty().withMessage("El contenido no puede estar vacío"),
    handleErrors
], updatePost);

// Eliminar post (solo autor)
router.delete("/:id", validateJWT, [
    param("id").isMongoId().withMessage("ID inválido"),
    handleErrors
], deletePost);

export default router;
