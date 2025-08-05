// Componente que muestra la descripción de un plato
// Recibe el texto como prop y lo renderiza con estilos adaptables

function DishDescription({ text }) {
  return (
    // Párrafo con estilos tipográficos:
    // - Tamaño base en móviles, más grande en pantallas medianas
    // - Color gris oscuro en modo claro, gris claro en modo oscuro
    // - Margen superior y espaciado entre líneas para mejor legibilidad
    <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
      {text}
    </p>
  );
}

// Exporta el componente para su uso en otras partes de la aplicación
export default DishDescription;