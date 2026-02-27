import Category from "./category.model.js"

export const createCategory = async (req, res) => {
    try {
        const data = req.body;
        const category = await Category.create(data);

        return res.status(201).json({
            message: "Categoría creada exitosamente",
            category
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error al crear la categoría",
            error: err.message
        });
    }
};

export const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({ status: "Activa" });
        return res.status(200).json({
            success: true,
            categories
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Error al obtener categorías",
            error: err.message
        });
    }
};

export const updateCategory = async (req, res) => {
    const { id } = req.params;
    const nuevosDatos = req.body;

    try {
        const categoriaActualizada = await Category.findByIdAndUpdate(id, nuevosDatos, { new: true });

        if (!categoriaActualizada) {
            return res.status(404).json({ message: "Categoría no encontrada" });
        }

        res.status(200).json({ message: "Categoría actualizada", categoria: categoriaActualizada });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar la categoría", error: error.message });
    }
}

export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findByIdAndUpdate(id, { status: "Inactiva" }, { new: true });

        if (!category) {
            return res.status(404).json({ success: false, message: "Categoría no encontrada" });
        }

        return res.status(200).json({
            success: true,
            message: "Categoría desactivada",
            category
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Error al desactivar la categoría",
            error: err.message
        });
    }
};
