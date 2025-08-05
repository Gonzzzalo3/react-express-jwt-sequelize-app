import axiosInstance from "./axiosInstance";

// Obtiene la información del perfil del usuario actual
export const getProfile = async () => {
  return await axiosInstance.get("/user/profile");
};

// Actualiza los campos del perfil del usuario
export const updateProfile = async (fields) => {
  return await axiosInstance.put("/user/edit-profile", fields);
};

// Cambia la contraseña del usuario usando la actual y la nueva
export const changePassword = async (currentPassword, newPassword) => {
  return axiosInstance.put("/user/change-password", {
    currentPassword,
    newPassword,
  });
};

// Elimina la cuenta del usuario actual
export const deleteAccount = async () => {
  return await axiosInstance.delete("/user/delete-account");
};