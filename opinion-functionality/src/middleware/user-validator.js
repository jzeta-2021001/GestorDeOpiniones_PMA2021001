import { body } from "express-validator";
import { emailExists, usernameExists } from "../helpers/db_validator.js";
import { handleErrors } from "./handle-erros.js";


export const registerValidator = [
    body("name").notEmpty().withMessage("El nombre es requerido"),
    body("username").notEmpty().withMessage("El username es requerido"),
    body("email").notEmpty().withMessage("El email es requerido"),
    body("email").isEmail().withMessage("No es un email válido"),
    body("email").custom(emailExists),
    body("username").custom(usernameExists),
    body("password").isStrongPassword({
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    }).withMessage("La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un símbolo"),
    handleErrors
]

export const loginValidator = [
    body("email").optional().isEmail().withMessage("No es un email válido"),
    body("username").optional().isString().withMessage("Username en formato erróneo"),
    body("password").notEmpty().withMessage("La contraseña es requerida"),
    handleErrors
]

export const assignClientRole = (req, res, next) => {
    req.body.role = "USER_ROLE";
    next();
};
