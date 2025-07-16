import MenuItem from "../models/menu_items.model.js";

export async function getAllMenuItems(req, res) {

    try{
        const items = await MenuItem.findAll();
        return res.status(200).json(items);

    }catch(error){
        console.log("Error: " + error);
        return res.status(500).json({error: "Error interno en el servidor"})
    }
}

async function name(params) {
    
}