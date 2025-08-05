// Importa los subcomponentes que conforman la tarjeta de ítem en el carrito
import DishImage from "./DishImage";           // Muestra la imagen del plato
import DishTitle from "./DishTitle";           // Muestra el nombre del plato
import QuantityController from "./QuantityController"; // Controla la cantidad del ítem
import DishTotal from "./DishTotal";           // Muestra el total por ítem

// Componente que representa una tarjeta individual de un plato en el carrito
function CartItemCard({ dish, onQuantityChange, onRemove }) {
  // Asegura que el precio sea un número válido
  const price =
    typeof dish.price === "number" ? dish.price : parseFloat(dish.price) || 0;

  // Obtiene la cantidad actual del plato (por defecto 1 si no está definida)
  const qty = dish.quantity ?? 1;

  // Calcula el total por este ítem (precio × cantidad)
  const lineTotal = price * qty;

  // Renderiza la tarjeta del ítem
  return (
    <div className="relative flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      
      {/* Botón para eliminar el ítem del carrito */}
      <button
        onClick={onRemove} // Ejecuta la función de eliminación
        aria-label={`Eliminar ${dish.name} del carrito`} // Mejora accesibilidad
        className="absolute top-2 right-2 text-red-500 hover:text-red-700 focus:outline-none cursor-pointer transition-transform hover:scale-110"
      >
        🗑️
      </button>

      {/* Imagen del plato */}
      <DishImage src={dish.image || dish.image_url} alt={dish.name} />

      {/* Contenido textual y controles */}
      <div className="flex-1">
        {/* Nombre del plato */}
        <DishTitle name={dish.name} />

        {/* Control de cantidad */}
        <QuantityController
          quantity={qty}
          onQuantityChange={(newQty) => onQuantityChange(newQty)}
        />

        {/* Total por ítem */}
        <DishTotal amount={lineTotal} />
      </div>
    </div>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default CartItemCard;