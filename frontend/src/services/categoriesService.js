import axiosInstance from "./AxiosInstance";

export const getAllCategories = async () => {

    return await axiosInstance.get("/categories/viewCategories")
}