import { useState } from "react";
import DishImage from "./DishImage";
import DishTitle from "./DishTitle";
import DishDescription from "./DishDescription";
import DishQuantitySelector from "./DishQuantitySelector";
import AddToCartButton from "./AddToCartButton";
import Divider from "../../Divider/Divider";

function DishDetailLayout({ dish }) {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    alert("¡Pedido añadido al carrito!");
  };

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

      <div className="flex-1 flex flex-col justify-center space-y-4">
        <div>
          <DishTitle name={dish.name} />
          <p className="text-lg font-semibold text-orange-600 dark:text-orange-400 mt-1">
            S/.{" "}
            {typeof dish.price === "number"
              ? dish.price.toFixed(2)
              : Number(dish.price || 0).toFixed(2)}
          </p>
        </div>

        <Divider />

        <DishDescription text={dish.description} />

        <Divider />

        <DishQuantitySelector
          quantity={quantity}
          onQuantityChange={setQuantity}
        />

        <AddToCartButton
          dish={dish}
          quantity={quantity}
          className="cursor-pointer"
          onClick={handleAddToCart}
        />
      </div>
    </section>
  );
}

export default DishDetailLayout;
