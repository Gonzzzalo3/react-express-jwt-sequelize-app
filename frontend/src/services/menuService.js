import axiosInstance from "./axiosInstance";

// Trae todos los ítems disponibles en el menú
export const getMenuItems = async () => {
  return await axiosInstance.get("/menu-items/menu");
};

// Trae el detalle de un ítem específico usando su ID
export const getMenuItemDetail = async (id) => {
  return await axiosInstance.get(`/menu-items/menu/${id}`);
};

// Trae los ítems del menú que pertenecen a una categoría específica
export const getMenuByCategory = async (name) => {
  return await axiosInstance.get(`/menu-items/menu/category/${name}`);
};

// Busca ítems del menú que coincidan con el término ingresado
export const getSearchResults = async (query) => {
  console.log("Llamando a API con:", query);
  return await axiosInstance.get("/menu-items/menu/search", {
    params: { query },
  });
};