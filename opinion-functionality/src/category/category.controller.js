import Category from "./category.model.js";

export const createCategory = async (req, res) => {
    try{
        const data = req.body;

        if(!data.titulo || !data.contenido){
            return res.status(400).json({
                message: "El título y el contenido son obligatorios",
                error: "Faltan campos requeridos"
            });
        }

        
        data.status = data.status || "Activa";
        const category = await Category.create(data);

        return res.status(201).json({
            message: "Categoría creada exitosamente",
            titulo: category.titulo,
            contenido: category.contenido,
            status: category.status
        });

    }catch (error) {
        return res.status(500).json({
            message: "Registro de la categoría falló",
            error : error.message
        });
    }
};

export const updateCategory = async (req, res) => {
    const { id } = req.body;
    const newData = req.body;

    try {
        const uppdatedCategory = await Category.findByIdAndUpdate(id, newData,{
            new: true
        });

        if(!uppdatedCategory){
            return res.status(404).json({
                message: "Categoría no encontrada",
                error: "El ID proporcionado no corresponde a ninguna categoría"
            });
        }

        
        res.status(200).json({
            message: "Categoría actualizada exitosamente",
            category: uppdatedCategory
        });
    }catch(er){
        res.status(500).json({
            message: "Actualización de la categoría falló",
            error: er.message   
        });
    }

};