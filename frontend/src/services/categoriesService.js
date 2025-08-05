import axiosInstance from "./axiosInstance";

// Obtiene todas las categorías disponibles en el sistema
export const getAllCategories = async () => {
  return await axiosInstance.get("/categories/viewCategories");
};