import axiosInstance from "./AxiosInstance";

export const getAllUserOrders = async () => {
  return await axiosInstance.get(`/orders/user-orders`);
};

export const getOrderDetails = async (id) => {
  return await axiosInstance.get(`/orders/order-detail/${id}`);
};

export const cancelOrder = async (id) => {
  return await axiosInstance.put(`/orders/cancel-order/${id}`);
};

export const createOrder = async (payload) => { 
  axiosInstance.post("/orders/create-order", payload);
}
