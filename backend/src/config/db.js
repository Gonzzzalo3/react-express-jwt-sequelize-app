// Importamos Sequelize, el ORM que facilita la interacción con bases de datos SQL
import { Sequelize } from "sequelize";

// Importamos dotenv para cargar variables de entorno desde el archivo .env
import dotenv from "dotenv";

// Cargamos las variables de entorno definidas en el archivo .env
dotenv.config();

/**
 * Configuración de la conexión a la base de datos MySQL usando Sequelize.
 * Las credenciales y parámetros se obtienen de variables de entorno para mayor seguridad.
 */
export const connection = new Sequelize(
    process.env.DB_NAME,       // Nombre de la base de datos
    process.env.DB_USER,       // Usuario de la base de datos
    process.env.DB_PASSWORD,   // Contraseña del usuario
    {
        host: process.env.DB_HOST,       // Dirección del host (ej. localhost o IP remota)
        port: process.env.DB_PORT,       // Puerto de conexión (por defecto MySQL usa 3306)
        dialect: "mysql",                // Especificamos el dialecto de SQL que usaremos
        logging: false,                  // Desactivamos el logging de consultas SQL en consola

        // Configuraciones adicionales para el comportamiento de los modelos
        define: {
            underscored: true,           // Convierte nombres de columnas a snake_case
            freezeTableName: true,       // Evita que Sequelize pluralice los nombres de las tablas
            timestamps: false            // Desactiva la creación automática de campos createdAt y updatedAt
        }
    }
);