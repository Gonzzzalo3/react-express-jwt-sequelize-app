// Importa el componente Link de React Router para navegación interna
import { Link } from "react-router-dom";

// Componente reutilizable que muestra un enlace para recuperación de contraseña
// Recibe una clase opcional como prop para permitir personalización de estilos
function PasswordRecoveryLink({ className = "" }) {
  return (
    // Contenedor con estilos de texto pequeño, color gris claro, centrado
    // Se combina con cualquier clase adicional pasada como prop
    <div className={`text-sm text-gray-500 dark:text-gray-300 text-center ${className}`}>
      {/* Enlace que redirige al usuario a la página de recuperación de contraseña */}
      <Link to="/forgot-password" className="hover:underline">
        ¿Olvidaste tu contraseña?
      </Link>
    </div>
  );
}

// Exporta el componente para que pueda ser utilizado en otras partes de la aplicación
export default PasswordRecoveryLink;