import axiosInstance from "./axiosInstance";

// Obtiene todas las órdenes del usuario actual
export const getAllUserOrders = async () => {
  return await axiosInstance.get("/orders/user-orders");
};

// Obtiene los detalles de una orden específica por ID
export const getOrderDetails = async (id) => {
  return await axiosInstance.get(`/orders/order-detail/${id}`);
};

// Cancela una orden usando su ID
export const cancelOrder = async (id) => {
  return await axiosInstance.put(`/orders/cancel-order/${id}`);
};

// Crea una nueva orden con los datos proporcionados
export const createOrder = async (payload) => {
  return await axiosInstance.post("/orders/create-order", payload);
};