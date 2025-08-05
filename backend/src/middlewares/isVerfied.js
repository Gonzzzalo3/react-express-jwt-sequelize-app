import { User } from "../models/index.js";

/**
 * Middleware que verifica si el usuario tiene su cuenta validada.
 * Requiere que `req.user` esté previamente poblado (por ejemplo, mediante autenticación JWT).
 */
async function requireVerification(req, res, next) {
  try {
    const user_id = req.user.id;

    // Busca al usuario por su ID
    const user = await User.findByPk(user_id);

    // Si el usuario no está verificado, bloquea el acceso
    if (!user.is_verified) {
      return res
        .status(403)
        .json({ error: "Cuenta no verificada, no se permite el acceso" });
    }

    // Si está verificado, continúa con la siguiente función en la cadena
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

export default requireVerification;