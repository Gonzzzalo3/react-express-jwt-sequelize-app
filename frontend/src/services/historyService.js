import axiosInstance from "./AxiosInstance";

export const getAllUserOrders = async () => {
    return await axiosInstance.get(`/orders/user-orders`);
}

export const getOrderDetails = async (id) => {
    return await axiosInstance.get(`/orders/order-detail/${id}`);
}