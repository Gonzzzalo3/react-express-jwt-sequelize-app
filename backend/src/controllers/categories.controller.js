import Category from "../models/categories.model.js";

export async function getAllCategories(req, res) {

    try {
        const categ = await Category.findAll();
        return res.status(200).json(categ);
    } catch (error) {
        console.error("Error: " + error.message);
        res.status(500).json({error: "Error interno del servidor"});
    } 
}