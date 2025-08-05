import { Order, OrderItem, MenuItem } from "../models/index.js";

export async function createOrder(req, res) {
  try {
    // Inicializa el total del pedido
    let total = 0;

    const user_id = req.user.id;
    const { delivery_address, payment_method, additional_details, items } = req.body;
    const métodosPermitidos = ["efectivo", "tarjeta", "yape"];

    // Verifica que haya al menos un ítem en la orden
    if (!items || items.length == 0) {
      return res.status(400).json({ error: "La Órden debe tener al menos un pedido" });
    }

    // Verifica que se haya enviado dirección y método de pago
    if (!delivery_address || !payment_method) {
      return res.status(400).json({ error: "La Órden debe tener dirección y método de pago" });
    }

    // Valida que el método de pago sea uno de los permitidos
    if (!métodosPermitidos.includes(payment_method)) {
      return res.status(400).json({ error: "Método de pago inválido." });
    }

    // Recorre cada ítem y calcula el total
    for (const item of items) {
      const menuItem = await MenuItem.findByPk(item.menu_item_id);

      // Si el ítem no existe, devuelve error
      if (!menuItem) {
        return res.status(400).json({ error: `Ítem no válido: ${item.menu_item_id}` });
      }

      total += menuItem.price * item.quantity;
    }

    // Crea la orden en la base de datos
    const order = await Order.create({
      user_id,
      status: "pendiente",
      total: total.toFixed(2),
      delivery_address,
      payment_method,
      additional_details,
    });

    // Registra cada ítem en la tabla order_items
    await Promise.all(
      items.map(async (item) => {
        const menuItem = await MenuItem.findByPk(item.menu_item_id);
        return OrderItem.create({
          order_id: order.id,
          menu_item_id: item.menu_item_id,
          quantity: item.quantity,
          unit_price: menuItem.price,
        });
      })
    );

    // Devuelve confirmación con el ID y total
    return res.status(201).json({
      message: "Orden registrada correctamente",
      order_id: order.id,
      total: total.toFixed(2),
    });
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error(error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function getUserOrders(req, res) {
  try {
    const user_id = req.user.id;

    // Busca todas las órdenes del usuario, ordenadas por fecha descendente
    const userOrders = await Order.findAll({
      where: { user_id },
      attributes: ["id", "status", "total", "created_at"],
      order: [["created_at", "DESC"]],
    });

    // Devuelve la lista de órdenes
    return res.status(200).json(userOrders);
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error(error);
    return res.status(500).json({ message: "Error interno en el servidor" });
  }
}

export async function getOrderDetails(req, res) {
  try {
    const user_id = req.user.id;
    const { orderId } = req.params;

    // Busca la orden del usuario junto con sus ítems y detalles del menú
    const order = await Order.findOne({
      where: { id: orderId, user_id },
      include: [
        {
          model: OrderItem,
          include: [MenuItem],
        },
      ],
    });

    // Si no se encuentra la orden, devuelve error
    if (!order) {
      return res.status(404).json({ error: "Orden no encontrada" });
    }

    // Formatea la respuesta para que sea más clara y útil en el frontend
    const formattedOrder = {
      id: order.id,
      total: parseFloat(order.total),
      status: order.status,
      delivery_address: order.delivery_address,
      payment_method: order.payment_method,
      additional_details: order.additional_details,
      created_at: order.created_at,
      items: order.OrderItems.map((item) => ({
        id: item.MenuItem?.id,
        name: item.MenuItem?.name,
        quantity: item.quantity,
        unit_price: parseFloat(item.unit_price),
        image_url: item.MenuItem?.image_url,
      })),
    };

    // Devuelve los detalles de la orden
    return res.status(200).json(formattedOrder);
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error(error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function cancelOrder(req, res) {
  try {
    const user_id = req.user.id;
    const { orderId } = req.params;

    // Busca la orden del usuario por ID
    const order = await Order.findOne({
      where: { id: orderId, user_id },
    });

    // Si no se encuentra, devuelve error
    if (!order) {
      return res.status(404).json({ error: "Órden no encontrada" });
    }

    // Cambia el estado de la orden a "cancelado"
    order.status = "cancelado";
    await order.save();

    // Devuelve confirmación de cancelación
    return res.status(200).json({ message: "Órden cancelada" });
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error(error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}
