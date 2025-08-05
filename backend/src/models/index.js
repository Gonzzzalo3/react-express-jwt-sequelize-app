import User from "./user.model.js";
import Order from "./orders.model.js";
import MenuItem from "./menu_items.model.js";
import OrderItem from "./order_items.model.js";
import Category from "./categories.model.js";

/**
 * Relaciones entre modelos
 * Define cómo se conectan las entidades en la base de datos relacional.
 */

// Un usuario puede tener múltiples órdenes
User.hasMany(Order, { foreignKey: "user_id" });
Order.belongsTo(User, { foreignKey: "user_id" });

// Una orden puede contener múltiples ítems
Order.hasMany(OrderItem, { foreignKey: "order_id" });
OrderItem.belongsTo(Order, { foreignKey: "order_id" });

// Cada ítem de orden está vinculado a un ítem del menú
OrderItem.belongsTo(MenuItem, { foreignKey: "menu_item_id" });

// Una categoría puede tener múltiples ítems del menú
Category.hasMany(MenuItem, { foreignKey: "categoryId" });
MenuItem.belongsTo(Category, { foreignKey: "categoryId" });

// Exportamos todos los modelos con sus relaciones ya definidas
export { User, MenuItem, Order, OrderItem, Category };