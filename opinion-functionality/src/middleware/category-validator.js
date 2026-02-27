import { body} from "express-validator";

 export const addCategory = [
    body("titulo").notEmpty().withMessage("El Titulo es Requerido"),
    body("contenido").notEmpty().withMessage("La descripcion del contenido es importante y requerida")
 ]



