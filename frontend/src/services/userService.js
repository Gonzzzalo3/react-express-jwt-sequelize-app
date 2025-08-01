import axiosInstance from "./AxiosInstance";

export const getProfile = async () => {

    return await axiosInstance.get("/user/profile");
}

export const updateProfile = async () => {

    return await axiosInstance.put("/user/edit-profile");
}

export const changePassword = async () => {

    return await axiosInstance.put("/user/change-password");
}

export const deleteAccount = async () => {

    return await axiosInstance.delete("/user/delete-account");
}