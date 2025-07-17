import { DataTypes, Sequelize } from "sequelize";
import { connection } from "../config/db.js";

const Category = connection.define("Category", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  }
}, {
    tableName: "categories",
    timestamps: false
});

export default Category;
