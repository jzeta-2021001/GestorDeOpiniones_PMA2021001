import {Router} from "express"
import {createCategory,updateCategory} from "../category/category.controller.js"
import {addCategory,categoryVAlidator } from "../middleware/category-validator.js"

const router = Router();
// Add Category
router.post(
    "/add",
    addCategory,
    createCategory

)

// Category update 
router.put(
    "/Update", 
    categoryVAlidator,
    addCategory,
    updateCategory
)

//List category
router.get(
    "/List",
    categoryVAlidator,
    addCategory,
    listCategory
)

//Validate category by id
router.get(
  "/:id",
  [
    param("id")
      .isMongoId()
      .withMessage("El id no es un ObjectId válido"),
    handleValidation,
  ],
  getCategoryById
);




// Delete update
export default router;