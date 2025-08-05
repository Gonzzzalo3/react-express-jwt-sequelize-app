// Importa el botón personalizado y el hook de navegación de React Router
import ActionButton from "../buttons/ActionButton.jsx";
import { useNavigate } from "react-router-dom";

// Componente que muestra un mensaje de éxito tras el registro de usuario
function SuccessRegister() {
  // Hook para redirigir al usuario programáticamente
  const navigate = useNavigate();

  return (
    // Contenedor con bordes redondeados, padding, sombra y espaciado vertical
    <div className="rounded-lg px-8 py-10 text-center space-y-6 shadow">
      {/* Título principal con estilo destacado */}
      <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-white">
        ¡Registro completado!
      </h2>

      {/* Mensaje informativo con texto centrado y colores adaptables al modo oscuro */}
      <p className="text-base text-center text-gray-600 dark:text-gray-400 max-w-md mx-auto">
        Tu cuenta fue creada con éxito. Ya puedes iniciar sesión y comenzar a
        usar la plataforma.
      </p>

      {/* Botón de acción que redirige al usuario a la página de login */}
      <ActionButton
        label="Ir al login"         // Texto del botón
        variant="primary"           // Variante de estilo (definida en el componente ActionButton)
        onClick={() => navigate("/login")} // Acción al hacer clic: redirige al login
      />
    </div>
  );
}

// Exporta el componente para su uso en otras partes de la aplicación
export default SuccessRegister;