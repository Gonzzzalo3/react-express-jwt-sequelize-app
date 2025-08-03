// src/components/Orders/CreateOrder/CartItemCard.jsx
import DishImage from "./DishImage";
import DishTitle from "./DishTitle";
import QuantityController from "./QuantityController";
import DishTotal from "./DishTotal";

function CartItemCard({ dish, onQuantityChange, onRemove }) {
  // forzamos price a número
  const price =
    typeof dish.price === "number" ? dish.price : parseFloat(dish.price) || 0;

  // cantidad actual del contexto
  const qty = dish.quantity ?? 1;

  // total de esta línea
  const lineTotal = price * qty;

  return (
    <div className="relative flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <button
        onClick={onRemove}
        aria-label={`Eliminar ${dish.name} del carrito`}
        className="absolute top-2 right-2 text-red-500 hover:text-red-700 focus:outline-none cursor-pointer transition-transform hover:scale-110"

      >
        🗑️
      </button>

      <DishImage src={dish.image || dish.image_url} alt={dish.name} />

      <div className="flex-1">
        <DishTitle name={dish.name} />

        <QuantityController
          quantity={qty}
          onQuantityChange={(newQty) => onQuantityChange(newQty)}
        />

        <DishTotal amount={lineTotal} />
      </div>
    </div>
  );
}

export default CartItemCard;
