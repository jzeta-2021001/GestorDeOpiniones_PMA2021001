import Comment from "./comment.model.js";
import Post from "../post/post.model.js";

export const createComment = async (req, res) => {
    try {
        const { texto, postId } = req.body;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({
                success: false,
                message: "La publicación no existe"
            });
        }

        const comment = new Comment({
            texto,
            autor: req.usuario._id,
            post: postId
        });

        await comment.save();
        await comment.populate("autor", "name username");

        return res.status(201).json({
            success: true,
            message: "Comentario creado exitosamente",
            comment
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al crear el comentario",
            error: error.message
        });
    }
};

export const getCommentsByPost = async (req, res) => {
    try {
        const { postId } = req.params;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({
                success: false,
                message: "La publicación no existe"
            });
        }

        const comments = await Comment.find({ post: postId })
            .populate("autor", "name username")
            .sort({ fechaCreacion: -1 });

        return res.status(200).json({
            success: true,
            total: comments.length,
            comments
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al obtener los comentarios",
            error: error.message
        });
    }
};

export const updateComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { texto } = req.body;

        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: "Comentario no encontrado"
            });
        }

        // Solo el autor puede editar
        if (comment.autor.toString() !== req.usuario._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "No tienes permiso para editar este comentario"
            });
        }

        comment.texto = texto;
        await comment.save();
        await comment.populate("autor", "name username");

        return res.status(200).json({
            success: true,
            message: "Comentario actualizado",
            comment
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al actualizar el comentario",
            error: error.message
        });
    }
};

export const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;

        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: "Comentario no encontrado"
            });
        }

        // Solo el autor puede eliminar
        if (comment.autor.toString() !== req.usuario._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "No tienes permiso para eliminar este comentario"
            });
        }

        await Comment.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Comentario eliminado exitosamente"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error al eliminar el comentario",
            error: error.message
        });
    }
};
