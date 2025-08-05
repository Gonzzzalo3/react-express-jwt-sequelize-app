// Componente que muestra el nombre del plato como título
function DishTitle({ name }) {
  return (
    // Encabezado <h3> con estilos visuales:
    // - Tamaño de texto base
    // - Fuente semibold
    // - Color adaptado al modo claro/oscuro
    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
      {name} {/* Muestra el nombre del plato */}
    </h3>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default DishTitle;