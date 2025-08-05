// Importamos el modelo Category que representa las categorías en la base de datos
import Category from "../models/categories.model.js";

/**
 * Controlador para obtener todas las categorías disponibles.
 * Realiza una consulta a la base de datos y devuelve el resultado como JSON.
 */
export async function getAllCategories(req, res) {
  try {
    // Consultamos todas las categorías registradas
    const categ = await Category.findAll();

    // Respondemos con el listado completo
    return res.status(200).json(categ);
  } catch (error) {
    // En caso de error, lo registramos en consola y devolvemos una respuesta genérica
    console.error("Error: " + error.message);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}