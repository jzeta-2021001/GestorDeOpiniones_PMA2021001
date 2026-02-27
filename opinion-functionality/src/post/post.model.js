import mongoose, { Schema, model } from "mongoose";

const postSchema = Schema({
    titulo: {
        type: String,
        required: true,
    },
    categoria: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    contenido: {
        type: String,
        required: true,
    },
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    fechaCreacion: {
        type: Date,
        default: Date.now,
    },
}, { timestamps: true });

export default model("Post", postSchema);
