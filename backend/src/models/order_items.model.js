import { DataTypes } from "sequelize";
import { connection } from "../config/db.js";

/**
 * Modelo OrderItem
 * Representa un ítem específico dentro de una orden.
 * Incluye referencia al producto, cantidad, precio unitario y subtotal.
 */
const OrderItem = connection.define(
  "OrderItem",
  {
    // Identificador único autoincremental
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    // Referencia a la orden principal
    order_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    // Referencia al ítem del menú
    menu_item_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    // Cantidad solicitada del ítem
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1, // No se permiten cantidades menores a 1
      },
    },

    // Precio unitario del ítem en el momento de la orden
    unit_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0, // No se permiten precios negativos
      },
    },

    // Subtotal calculado (unit_price * quantity)
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true, // Puede calcularse automáticamente si se desea
    },
  },
  {
    tableName: "order_items", // Nombre explícito de la tabla
    timestamps: false,        // Desactiva campos automáticos de fecha
  }
);

export default OrderItem;