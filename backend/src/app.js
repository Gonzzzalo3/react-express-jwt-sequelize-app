import { connection } from "./config/db.js";
import express from "express";
import dotenv from "dotenv";
import { User, MenuItem, Order, OrderItem } from "./models/index.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

(async () => {
  try {
    //inicializar la base de datos
    await connection.authenticate();
    await connection.sync();
    console.log("Base de datos conectada con éxito");

    //inicializar el servidor
    await app.listen(PORT);
    console.log("Servidor escuchando en el puerto: " + PORT);

    console.log("Plato creado")

  } catch (error) {
    console.log("Ocurrió un error: " + error.message);
  }
})();
