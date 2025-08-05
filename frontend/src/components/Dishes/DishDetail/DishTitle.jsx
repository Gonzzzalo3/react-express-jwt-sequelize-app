// Componente que muestra el nombre del plato como título principal
function DishTitle({ name }) {
  return (
    // Título con estilos tipográficos:
    // - Tamaño grande en móviles, aún mayor en pantallas medianas
    // - Fuente en negrita
    // - Color oscuro en modo claro, blanco en modo oscuro
    // - Espaciado entre letras para mejor legibilidad
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-wide">
      {name} {/* Muestra el nombre del plato */}
    </h1>
  );
}

// Exporta el componente para que pueda usarse en otros módulos
export default DishTitle;