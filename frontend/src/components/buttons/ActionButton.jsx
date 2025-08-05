// Componente reutilizable de botón con variantes de estilo y comportamiento dinámico

function ActionButton({
  label,                 // Texto que se muestra en el botón
  variant = "primary",   // Variante de estilo (por defecto: "primary")
  type = "button",       // Tipo de botón HTML (por defecto: "button")
  onClick,               // Función que se ejecuta al hacer clic
  className = "",        // Clases adicionales para personalización
}) {
  // Clases base comunes para todos los botones
  const base =
    "px-4 py-2 rounded font-semibold text-white transition-colors duration-200 cursor-pointer";

  // Variantes de estilo según el propósito del botón
  const variants = {
    primary: "bg-[#FF934F] hover:bg-[#EC7C26]", // Naranja vibrante
    secondary: "bg-gray-600 hover:bg-gray-700 dark:bg-gray-400 dark:hover:bg-gray-500", // Neutro adaptable
    success: "bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600", // Verde para éxito
    danger: "bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600", // Rojo para acciones destructivas
  };

  return (
    // Botón HTML con clases combinadas: base + variante + personalización externa
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} w-full ${className}`}
    >
      {label}
    </button>
  );
}

// Exporta el componente para su uso en otras partes de la aplicación
export default ActionButton;