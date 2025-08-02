import axiosInstance from "./AxiosInstance";

export const loginUser = async (formData) => {
  const response = await axiosInstance.post("/auth/login", formData);
  return response.data;
};

export const registerUser = async (formData) => {
  return await axiosInstance.post("auth/register", formData);
};

export const verifyAccount = async (code) => {
  return await axiosInstance.post("auth/verify-account", { code });
};

export const requestPasswordReset = async (email) => {
  const response = await axiosInstance.post("/auth/reset-password", { email });
  return response.data;
};

export const resetPassword = async ({ email, code, newPassword }) => {
  const response = await axiosInstance.post("/auth/reset-password/input", {
    email,
    code,
    newPassword,
  });
  return response.data;
};

export const verifyResetCode = async ({ email, code }) => {
  const response = await axiosInstance.post("/auth/reset-password/verify", {
    email,
    code,
  });
  return response.data;
};
