// Componente visual que representa una línea divisoria horizontal
function Divider() {
  return (
    // Línea horizontal con estilos adaptativos:
    // - Borde superior gris claro en modo claro
    // - Borde superior gris oscuro en modo oscuro
    // - Margen vertical para separación entre secciones
    <hr className="border-t border-gray-200 dark:border-gray-700 my-6" />
  );
}

// Exporta el componente para que pueda usarse en otros módulos
export default Divider;