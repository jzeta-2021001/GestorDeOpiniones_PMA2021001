import { Schema, model } from "mongoose";

const userSchema = Schema({
    name: {
        type: String,
        required: true,
    },
    surname: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    username: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["USER_ROLE", "ADMIN_ROLE"],
        default: "USER_ROLE",
    },
    // status booleano para validate_jwt
    // Para saber si está activo o desactivado el usuario, sin eliminarlo de la DB
    status: {
        type: Boolean,
        default: true,
    }
});

export default model("User", userSchema);
