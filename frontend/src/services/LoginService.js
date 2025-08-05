import axiosInstance from "./axiosInstance";

// Inicia sesión con las credenciales del usuario
export const loginUser = async (formData) => {
  const response = await axiosInstance.post("/auth/login", formData);
  return response.data;
};

// Registra un nuevo usuario con los datos del formulario
export const registerUser = async (formData) => {
  const response = await axiosInstance.post("/auth/register", formData);
  return response.data;
};

// Verifica la cuenta del usuario usando el código enviado por correo
export const verifyAccount = async (code) => {
  const response = await axiosInstance.post("/auth/verify-account", { code });
  return response.data;
};

// Solicita el envío de un correo para restablecer la contraseña
export const requestPasswordReset = async (email) => {
  const response = await axiosInstance.post("/auth/reset-password", { email });
  return response.data;
};

// Envía el nuevo password junto con el código de verificación
export const resetPassword = async ({ email, code, newPassword }) => {
  const response = await axiosInstance.post("/auth/reset-password/input", {
    email,
    code,
    newPassword,
  });
  return response.data;
};

// Verifica que el código de recuperación sea válido
export const verifyResetCode = async ({ email, code }) => {
  const response = await axiosInstance.post("/auth/reset-password/verify", {
    email,
    code,
  });
  return response.data;
};