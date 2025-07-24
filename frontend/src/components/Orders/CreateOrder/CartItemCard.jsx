import { useState } from "react";
import DishImage from "./DishImage";
import DishTitle from "./DishTitle";
import QuantityController from "./QuantityController";
import DishTotal from "./DishTotal";

function CartItemCard({ dish }) {
  const [total, setTotal] = useState(dish.price);

  return (
    <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <DishImage src={dish.image} alt={dish.name} />
      <div className="flex-1">
        <DishTitle name={dish.name} />
        <QuantityController price={dish.price} onTotalChange={setTotal} />
        <DishTotal amount={total} />
      </div>
    </div>
  );
}

export default CartItemCard;