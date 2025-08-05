// axiosInstance.js
import axios from "axios";

// Se crea una instancia personalizada de Axios con configuración base
const axiosInstance = axios.create({
  baseURL: "http://localhost:3000", // URL base para todas las peticiones
  headers: { "Content-Type": "application/json" }, // Tipo de contenido por defecto
});

// Interceptor de solicitud: agrega el token JWT si existe
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // Se obtiene el token del almacenamiento local

  // Si hay token y headers definidos, se agrega el encabezado de autorización
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config; // Se retorna la configuración modificada
});

// Interceptor de respuesta: maneja errores globales como 401 y 403
axiosInstance.interceptors.response.use(
  response => response, // Si la respuesta es exitosa, se retorna tal cual

  error => {
    const status = error.response?.status; // Se obtiene el código de estado HTTP

    // Si el usuario no está autenticado, se redirige al login
    if (status === 401) {
      window.location.href = "/login";
    }
    // Si el usuario no tiene permisos, se redirige a verificación
    else if (status === 403) {
      window.location.href = "/verification";
    }

    // Se propaga el error para que pueda ser manejado localmente si se desea
    return Promise.reject(error);
  }
);

// Se exporta la instancia para usarla en servicios como historyService, authService, etc.
export default axiosInstance;