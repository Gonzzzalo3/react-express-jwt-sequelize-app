import { connection } from "../config/db.js";
import { DataTypes } from "sequelize";

/**
 * Modelo User
 * Representa a un usuario registrado en el sistema.
 * Incluye datos personales, credenciales, estado de cuenta y verificación.
 */
const User = connection.define(
  "User",
  {
    // Identificador único autoincremental
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    // Nombre y apellido del usuario
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    // Nombre de usuario único
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    // Correo electrónico único
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
    },

    // Contraseña encriptada
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    // Género del usuario
    gender: {
      type: DataTypes.ENUM("Masculino", "Femenino", "Otro"),
      allowNull: false,
    },

    // Fecha de nacimiento
    birthdate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    // Rol del usuario (por ahora solo "cliente")
    role: {
      type: DataTypes.ENUM("cliente"),
      allowNull: false,
      defaultValue: "cliente",
    },

    // Estado de la cuenta
    account_status: {
      type: DataTypes.ENUM("activo", "desactivado"),
      allowNull: false,
      defaultValue: "activo",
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

    // Código de verificación para activar la cuenta
    verification_code: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // Estado de verificación
    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    // Código para restablecer contraseña
    password_reset_code: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    // Fecha de expiración del código de restablecimiento
    reset_code_expires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "users", // Nombre explícito de la tabla
    timestamps: false,  // Desactiva timestamps automáticos
  }
);

export default User;