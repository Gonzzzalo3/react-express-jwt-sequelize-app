import axiosInstance from "./AxiosInstance";

export const getProfile = async () => {
  return await axiosInstance.get("/user/profile");
};

export const updateProfile = async (fields) => {
  return await axiosInstance.put("/user/edit-profile", fields);
};

export const changePassword = async (currentPassword, newPassword) => {
  return axiosInstance.put("/user/change-password", {
    currentPassword,
    newPassword,
  });
};

export const deleteAccount = async () => {
  return await axiosInstance.delete("/user/delete-account");
};
