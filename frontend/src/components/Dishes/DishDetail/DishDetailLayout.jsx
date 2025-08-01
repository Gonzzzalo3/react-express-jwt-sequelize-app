// DishDetailLayout.jsx
import { useState } from "react";
import DishImage from "./DishImage";
import DishTitle from "./DishTitle";
import DishDescription from "./DishDescription";
import DishQuantitySelector from "./DishQuantitySelector";
import AddToCartButton from "./AddToCartButton";

function DishDetailLayout({ dish }) {
  const [quantity, setQuantity] = useState(1);

  if (!dish || !dish.image_url || !dish.name) {
    return (
      <section className="p-6 text-center text-gray-500 dark:text-gray-400">
        <p>Detalles del plato no disponibles. 🤷‍♂️</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col md:flex-row gap-10 p-6">
      <DishImage src={dish.image_url} alt={dish.name} />

      <div className="flex-1 flex flex-col justify-center">
        <DishTitle name={dish.name} />
        <DishDescription text={dish.description} />

        {/* 1) Pasamos quantity y el setter */}
        <DishQuantitySelector
          quantity={quantity}
          onQuantityChange={setQuantity}
        />

        {/* 2) Pasamos quantity al botón */}
        <AddToCartButton dish={dish} quantity={quantity} />
      </div>
    </section>
  );
}

export default DishDetailLayout;