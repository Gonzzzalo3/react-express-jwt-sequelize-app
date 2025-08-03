import MenuItem from "../models/menu_items.model.js";
import Category from "../models/categories.model.js";
import { Op } from "sequelize";

export async function getAllMenuItems(req, res) {
  try {
    const items = await MenuItem.findAll();
    return res.status(200).json(items);
  } catch (error) {
    console.log("Error: " + error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function MenuItemDetails(req, res) {
  try {
    const { id } = req.params;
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

export async function getMenuByCategory(req, res) {
  try {
    const { name } = req.params;
    const category = await Category.findOne({ where: { name } });

    if (!category) {
      res.status(404).json({ error: "Categoría no encontrada" });
    }

    const items = await MenuItem.findAll({
      where: { categoryId: category.id },
    });

    return res.status(200).json(items);
  } catch (error) {
    console.error("Error: " + error.message);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function searchMenuItems(req, res) {
  try {
    const { query } = req.query;
    if (typeof query !== "string" || !query.trim()) {
      return res
        .status(400)
        .json({ error: "Debe proporcionar un término de búsqueda válido" });
    }

    const trimmedQuery = query.trim();

    console.log(`🔍 Buscando menú con: "${trimmedQuery}"`);

    const items = await MenuItem.findAll({
      attributes: ["id", "name", "image_url"], // 👈 incluimos la imagen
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
