import axiosInstance from "./AxiosInstance";

export const loginUser = async (FormData) => {
    return await axiosInstance.post("/auth/login", FormData);
};