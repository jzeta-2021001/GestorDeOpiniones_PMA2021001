"use strict"

import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import { dbConnection } from "./mongo.js"
import apiLimiter from "../src/middleware/rate_limit_validator.js"
import authRoutes from "../src/auth/auth.routes.js"
import userRoutes from "../src/user/user.routes.js"
import categoryRoutes from "../src/category/category.routes.js"
import postRoutes from "../src/post/post.routes.js"
import commentRoutes from "../src/comment/comment.routes.js"
import { globalErrorHandler } from "../src/middleware/handle-erros.js"
import createAdmin from "../src/auth/auth.controller.js"

const middlewares = (app) => {
    app.use(express.urlencoded({ extended: false }))
    app.use(express.json())
    app.use(cors())
    app.use(helmet())
    app.use(morgan("dev"))
    app.use(apiLimiter)
}

const routes = (app) => {
    app.use("/GestorOpiniones/v1/auth", authRoutes)
    app.use("/GestorOpiniones/v1/user", userRoutes)
    app.use("/GestorOpiniones/v1/category", categoryRoutes)
    app.use("/GestorOpiniones/v1/post", postRoutes)
    app.use("/GestorOpiniones/v1/comment", commentRoutes)

    // Middleware global de errores (siempre al final)
    app.use(globalErrorHandler)
}

const conectarDB = async () => {
    try {
        await dbConnection()
    } catch (err) {
        console.log(`Database connection failed: ${err}`)
        process.exit(1)
    }
}

export const initServer = async() => {
    const app = express()
    try {
        await createAdmin()
        middlewares(app)
        conectarDB()
        routes(app)
        app.listen(process.env.PORT)
        console.log(`Server running on port ${process.env.PORT}`)
    } catch (err) {
        console.log(`Server init failed: ${err}`)
    }
}
