import User from "./user.model.js";
import Order from "./orders.model.js";
import MenuItem from "./menu_items.model.js";
import OrderItem from "./order_items.model.js";
import Category from "./categories.model.js";

//Relaciones entre usuario y órdenes, teniendo en cuenta que un usuario tiene varias órdenes
User.hasMany(Order, { foreignKey: "user_id" });
Order.belongsTo(User, { foreignKey: "user_id" });

//Relaciones entre pedido y sus items
Order.hasMany(OrderItem, { foreignKey: "order_id" });
OrderItem.belongsTo(Order, { foreignKey: "order_id" });

//Relaciones entre item a plato
OrderItem.belongsTo(MenuItem, { foreignKey: "menu_item_id" });

Category.hasMany(MenuItem, { foreignKey: "categoryId" });
MenuItem.belongsTo(Category, { foreignKey: "categoryId" });

export { User, MenuItem, Order, OrderItem, Category };
