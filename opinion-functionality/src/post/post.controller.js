import Post from "./post.model.js";

export const createPost = async (req, res) => {
    try {
        const { titulo, categoria, contenido } = req.body;

        const newPost = new Post({
            titulo,
            categoria,
            contenido,
            autor: req.usuario._id,
        });

        await newPost.save();
        await newPost.populate("autor", "name username");
        await newPost.populate("categoria", "titulo");

        return res.status(201).json({
            success: true,
            message: "Post creado exitosamente",
            post: newPost
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al crear el post",
            error: error.message
        });
    }
};

export const getPosts = async (req, res) => {
    try {
        const { limite = 10, desde = 0 } = req.query;

        const [total, posts] = await Promise.all([
            Post.countDocuments(),
            Post.find()
                .skip(Number(desde))
                .limit(Number(limite))
                .populate("autor", "name username")
                .populate("categoria", "titulo")
                .sort({ fechaCreacion: -1 })
        ]);

        return res.status(200).json({
            success: true,
            total,
            posts
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al obtener los posts",
            error: error.message
        });
    }
};

export const getPostById = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id)
            .populate("autor", "name username")
            .populate("categoria", "titulo");

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post no encontrado"
            });
        }

        return res.status(200).json({
            success: true,
            post
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al obtener el post",
            error: error.message
        });
    }
};

export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, categoria, contenido } = req.body;

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post no encontrado"
            });
        }

        // Solo el autor puede editar
        if (post.autor.toString() !== req.usuario._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "No tienes permiso para editar este post"
            });
        }

        const updated = await Post.findByIdAndUpdate(
            id,
            { titulo, categoria, contenido },
            { new: true }
        ).populate("autor", "name username").populate("categoria", "titulo");

        return res.status(200).json({
            success: true,
            message: "Post actualizado",
            post: updated
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al actualizar el post",
            error: error.message
        });
    }
};

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post no encontrado"
            });
        }

        // Solo el autor puede eliminar
        if (post.autor.toString() !== req.usuario._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "No tienes permiso para eliminar este post"
            });
        }

        await Post.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Post eliminado exitosamente"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al eliminar el post",
            error: error.message
        });
    }
};
