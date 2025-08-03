import axiosInstance from "./AxiosInstance";

export const getMenuItems = async () => {
  return await axiosInstance.get("/menu-items/menu");
};

export const getMenuItemDetail = async (id) => {
  return await axiosInstance.get(`/menu-items/menu/${id}`);
};

export const getMenuByCategory = async (name) => {
  return await axiosInstance.get(`menu-items/menu/category/${name}`);
};

export const getSearchResults = async (query) => {
  console.log("📡 Llamando a API con:", query);
  return await axiosInstance.get("menu-items/menu/search", {
    params: { query },
  });
};
