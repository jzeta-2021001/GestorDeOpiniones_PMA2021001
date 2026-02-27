import mongoose, { Schema, model } from "mongoose";

const commentSchema = Schema({
    texto: {
        type: String,
        required: true,
    },
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: true,
    },
    fechaCreacion: {
        type: Date,
        default: Date.now,
    }
}, { timestamps: true });

export default model("Comment", commentSchema);
