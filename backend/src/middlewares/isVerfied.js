import {User} from "../models/index.js"

async function requireVerification(req, res, next) {
    try{
        
        const user_id = req.user.id;
        const user = await User.findByPk(user_id);

        if(!user.is_verified){

            return res.status(403).json({error: "Cuenta no verificada, no se permite el acceso"})
        }

        next();

    }catch(error){
        console.error(error);
        return res.status(500).json({error: "Error interno del servidor"})
    }
}

export default requireVerification;