import { connection } from "./config/db.js";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import menuRoutes from "./routes/menu_items.routes.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/categories.routes.js";
import orderRoutes from "./routes/orders.routes.js";
import cors from "cors";

// Carga variables de entorno desde .env
dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Configuración de CORS para permitir solicitudes desde el frontend
app.use(
  cors({
    origin: "http://localhost:5173", // origen permitido (frontend)
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middleware para parsear JSON en las solicitudes
app.use(express.json());

// Rutas principales agrupadas por funcionalidad
app.use("/auth", authRoutes);
app.use("/menu-items", menuRoutes);
app.use("/user", userRoutes);
app.use("/categories", categoryRoutes);
app.use("/orders", orderRoutes);

// Inicialización de la base de datos y del servidor
(async () => {
  try {
    // Autenticación de la conexión con la base de datos
    await connection.authenticate();

    // Sincronización de modelos con la base de datos
    await connection.sync();

    console.log("Base de datos conectada con éxito");

    // Inicio del servidor en el puerto definido
    await app.listen(PORT);
    console.log("Servidor escuchando en el puerto: " + PORT);
  } catch (error) {
    console.log("Ocurrió un error: " + error.message);
  }
})();