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

export async function MenuItemDetails(req, res) {
    
    try {  
        const {id} = req.params;
        const item = await MenuItem.findByPk(id);

        if(!item){
            return res.status(404).json({error: "Producto no encontrado"})
        }

        return res.status(200).json(item)

    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({error: "Error interno en el servidor"});
    }
}