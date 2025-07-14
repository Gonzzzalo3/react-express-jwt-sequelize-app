import { connection } from "./config/db.js";
import express from "express"
import dotenv from "dotenv"

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

(async () => {
    try{

        //inicializar la base de datos
        await connection.authenticate();
        console.log("Base de datos conectada con éxito")

        //inicializar el servidor
        app.listen(PORT);
        console.log("Servidor escuchando en el puerto: " + PORT)

    }catch(error){

        console.log("Ocurrió un error: " + error.message);
    }
})();