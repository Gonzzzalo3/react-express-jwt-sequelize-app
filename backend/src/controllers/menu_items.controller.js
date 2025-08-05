import MenuItem from "../models/menu_items.model.js";
import Category from "../models/categories.model.js";
import { Op } from "sequelize";

/**
 * Obtiene todos los ítems del menú sin filtros.
 */
export async function getAllMenuItems(req, res) {
  try {
    const items = await MenuItem.findAll();
    return res.status(200).json(items);
  } catch (error) {
    console.log("Error: " + error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

/**
 * Obtiene los detalles de un ítem específico del menú por su ID.
 */
export async function MenuItemDetails(req, res) {
  try {
    const { id } = req.params;

    // Busca el ítem por clave primaria
    const item = await MenuItem.findByPk(id);

    if (!item) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    return res.status(200).json(item);
  } catch (error) {
    console.log("Error: " + error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

/**
 * Obtiene todos los ítems del menú que pertenecen a una categoría específica.
 */
export async function getMenuByCategory(req, res) {
  try {
    const { name } = req.params;

    // Busca la categoría por nombre
    const category = await Category.findOne({ where: { name } });

    if (!category) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }

    // Busca los ítems que pertenecen a esa categoría
    const items = await MenuItem.findAll({
      where: { categoryId: category.id },
    });

    return res.status(200).json(items);
  } catch (error) {
    console.error("Error: " + error.message);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

/**
 * Realiza una búsqueda en el menú por nombre o descripción.
 * Devuelve ítems que coincidan parcialmente con el término de búsqueda.
 */
export async function searchMenuItems(req, res) {
  try {
    const { query } = req.query;

    // Validación básica del término de búsqueda
    if (typeof query !== "string" || !query.trim()) {
      return res
        .status(400)
        .json({ error: "Debe proporcionar un término de búsqueda válido" });
    }

    const trimmedQuery = query.trim();
    console.log(`🔍 Buscando menú con: "${trimmedQuery}"`);

    // Búsqueda por nombre o descripción usando LIKE
    const items = await MenuItem.findAll({
      attributes: ["id", "name", "image_url"], // Solo retornamos campos relevantes
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${trimmedQuery}%` } },
          { description: { [Op.like]: `%${trimmedQuery}%` } },
        ],
      },
    });

    console.log(`✅ Resultados encontrados: ${items.length}`);
    return res.status(200).json(items);
  } catch (error) {
    console.error("❌ Error en búsqueda:", error.message);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}