import jwt from "jsonwebtoken";

/**
 * Middleware para verificar el token JWT en el encabezado Authorization.
 * Si el token es válido, se adjunta el payload decodificado a `req.user`.
 */
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  // Validamos que el encabezado exista y tenga el formato correcto
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }

  // Extraemos el token del encabezado
  const token = authHeader.split(" ")[1];

  try {
    // Verificamos y decodificamos el token usando la clave secreta
    const decoded = jwt.verify(token, process.env.SECRET);

    // Adjuntamos el payload decodificado al objeto `req` para uso posterior
    req.user = decoded;

    // Continuamos con la siguiente función en la cadena
    next();
  } catch (error) {
    console.error(
      "Error al verificar token:",
      error.name,
      "-",
      error.message
    );

    // Si el token es inválido o expiró, bloqueamos el acceso
    return res.status(403).json({ error: "Token inválido o expirado" });
  }
}

export default verifyToken;