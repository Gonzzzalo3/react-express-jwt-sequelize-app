import { DataTypes } from "sequelize";
import { connection } from "../config/db.js";

/**
 * Modelo MenuItem
 * Representa un ítem del menú disponible para pedidos.
 */
const MenuItem = connection.define(
  "MenuItem",
  {
    // Identificador único autoincremental
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    // Nombre del ítem (obligatorio)
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    // Descripción opcional del ítem
    description: {
      type: DataTypes.TEXT,
    },

    // Precio del ítem, con validación mínima
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },

    // URL de imagen del ítem (opcional)
    image_url: {
      type: DataTypes.STRING(255),
    },

    // Estado de disponibilidad del ítem
    is_available: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    // Timestamps personalizados (no gestionados automáticamente)
    created_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    // Relación con la categoría
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "categoryId", // Asegura el nombre correcto en la base de datos
    },
  },
  {
    tableName: "menu_items", // Nombre explícito de la tabla
    timestamps: false,       // Desactiva timestamps automáticos
  }
);

export default MenuItem;