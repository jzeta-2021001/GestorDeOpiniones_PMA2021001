export const hasRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(500).json({
                success: false,
                message: "Se requiere validar el token antes de validar el role"
            })
        }

        if (!roles.includes(req.usuario.role)) {
            return res.status(403).json({
                success: false,
                message: `Acceso denegado. Se requiere uno de los siguientes roles: ${roles.join(", ")}`
            })
        }
        next()
    }
}
