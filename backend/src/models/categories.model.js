import { DataTypes, Sequelize } from "sequelize";
import { connection } from "../config/db.js";

/**
 * Modelo Category
 * Representa una categoría de productos en el sistema.
 */
const Category = connection.define(
  "Category",
  {
    // Identificador único autoincremental
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    // Nombre de la categoría (único y obligatorio)
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
  },
  {
    // Nombre explícito de la tabla en la base de datos
    tableName: "categories",

    // Desactiva los campos `createdAt` y `updatedAt`
    timestamps: false,
  }
);

export default Category;