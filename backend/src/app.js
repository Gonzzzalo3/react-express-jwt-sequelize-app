import { connection } from "./config/db.js";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import menuRoutes from "./routes/menu_items.routes.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/categories.routes.js";
import orderRoutes from "./routes/orders.routes.js";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/menu-items", menuRoutes);
app.use("/user", userRoutes);
app.use("/categories", categoryRoutes);
app.use("/orders", orderRoutes);

(async () => {
  try {
    //inicializar la base de datos
    await connection.authenticate();
    await connection.sync();
    console.log("Base de datos conectada con éxito");

    //inicializar el servidor
    await app.listen(PORT);
    console.log("Servidor escuchando en el puerto: " + PORT);

  } catch (error) {
    console.log("Ocurrió un error: " + error.message);
  }
})();
