import { DataTypes } from "sequelize";
import { connection } from "../config/db.js";

/**
 * Modelo Order
 * Representa una orden realizada por un usuario.
 * Incluye estado, total, dirección de entrega, método de pago y detalles adicionales.
 */
const Order = connection.define(
  "Order",
  {
    // Identificador único autoincremental
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    // Referencia al usuario que realizó la orden
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    // Estado de la orden
    status: {
      type: DataTypes.ENUM("pendiente", "entregado", "cancelado"),
      allowNull: false,
      defaultValue: "pendiente",
    },

    // Total de la orden
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
      get() {
        const raw = this.getDataValue("total");
        return raw === null ? null : parseFloat(raw);
      },
    },

    // Dirección de entrega
    delivery_address: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    // Método de pago
    payment_method: {
      type: DataTypes.ENUM("efectivo", "tarjeta", "yape"),
      allowNull: false,
    },

    // Timestamps personalizados
    created_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    // Campo opcional para observaciones o instrucciones
    additional_details: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "orders", // Nombre explícito de la tabla
    timestamps: false,   // Desactiva timestamps automáticos
  }
);

export default Order;