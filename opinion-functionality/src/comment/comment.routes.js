import { Router } from "express";
import { createComment, getCommentsByPost, updateComment, deleteComment } from "./coment.controller.js";
import { validateJWT } from "../middleware/validate-jwt.js";
import { body, param } from "express-validator";
import { handleErrors } from "../middleware/handle-erros.js";

const router = Router();

// Crear comentario (autenticado)
router.post("/", validateJWT, [
    body("texto").notEmpty().withMessage("El texto del comentario es requerido"),
    body("postId").notEmpty().withMessage("El ID del post es requerido").isMongoId().withMessage("ID de post inválido"),
    handleErrors
], createComment);

// Listar comentarios por publicación (público)
router.get("/post/:postId", [
    param("postId").isMongoId().withMessage("ID de post inválido"),
    handleErrors
], getCommentsByPost);

// Editar comentario (solo autor)
router.put("/:id", validateJWT, [
    param("id").isMongoId().withMessage("ID inválido"),
    body("texto").notEmpty().withMessage("El texto no puede estar vacío"),
    handleErrors
], updateComment);

// Eliminar comentario (solo autor)
router.delete("/:id", validateJWT, [
    param("id").isMongoId().withMessage("ID inválido"),
    handleErrors
], deleteComment);

export default router;