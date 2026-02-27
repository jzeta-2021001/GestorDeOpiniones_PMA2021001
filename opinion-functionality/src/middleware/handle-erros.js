import { validationResult } from "express-validator";

// Middleware para capturar errores de express-validator en rutas
export const handleErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }
    next();
};

// Middleware global de errores (4 parámetros - Express lo detecta automáticamente)
export const globalErrorHandler = (err, req, res, next) => {
    console.error(err.stack);

    if (err.status === 400 || err.errors) {
        return res.status(400).json({
            success: false,
            errors: err.errors
        });
    }

    return res.status(500).json({
        success: false,
        message: err.message || "Error interno del servidor"
    });
};
