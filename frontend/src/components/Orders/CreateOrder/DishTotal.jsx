// Componente que muestra el total por ítem (precio × cantidad)
function DishTotal({ amount }) {
  return (
    // Párrafo con estilos visuales:
    // - Texto pequeño y semibold
    // - Color gris adaptado al modo claro/oscuro
    // - Margen superior para separación
    <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mt-2">
      Total:{" "}
      <span className="text-gray-900 dark:text-white">
        S/. {amount.toFixed(2)} {/* Muestra el total con dos decimales */}
      </span>
    </p>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default DishTotal;