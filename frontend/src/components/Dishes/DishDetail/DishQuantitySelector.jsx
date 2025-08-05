// Componente que permite al usuario seleccionar la cantidad de platos a pedir
function DishQuantitySelector({ quantity, onQuantityChange }) {
  // Función para disminuir la cantidad, asegurando que no baje de 1
  const decrease = () => onQuantityChange(Math.max(1, quantity - 1));

  // Función para aumentar la cantidad
  const increase = () => onQuantityChange(quantity + 1);

  return (
    // Contenedor con alineación horizontal y espaciado entre elementos
    <div className="flex items-center gap-4 mt-6">
      {/* Botón para disminuir la cantidad */}
      <button
        onClick={decrease} // Ejecuta la función decrease al hacer clic
        className="px-4 py-2 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white font-bold text-lg shadow-sm transition cursor-pointer"
      >
        – {/* Símbolo de resta */}
      </button>

      {/* Muestra la cantidad actual */}
      <span className="text-xl font-semibold text-gray-900 dark:text-white">
        {quantity}
      </span>

      {/* Botón para aumentar la cantidad */}
      <button
        onClick={increase} // Ejecuta la función increase al hacer clic
        className="px-4 py-2 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white font-bold text-lg shadow-sm transition cursor-pointer"
      >
        + {/* Símbolo de suma */}
      </button>
    </div>
  );
}

// Exporta el componente para que pueda usarse en otros módulos
export default DishQuantitySelector;