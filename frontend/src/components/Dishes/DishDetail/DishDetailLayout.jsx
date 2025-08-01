import DishImage from "./DishImage";
import DishTitle from "./DishTitle";
import DishDescription from "./DishDescription";
import DishQuantitySelector from "./DishQuantitySelector";
import AddToCartButton from "./AddToCartButton";

function DishDetailLayout({ dish }) {

  console.log("Dish recibido:", dish);

   if (!dish || !dish.image_url || !dish.name) {

    return (
      <section className="p-6 text-center text-gray-500 dark:text-gray-400">
        <p>Detalles del plato no disponibles. 🤷‍♂️</p>
      </section>
    );
  }

  const handleAddToCart = () => {
    console.log("Agregado:", dish.name);
  };

  

  return (
    <section className="flex flex-col md:flex-row gap-10 p-6">
      <DishImage src={dish.image_url} alt={dish.name} />

      <div className="flex-1 flex flex-col justify-center">
        <DishTitle name={dish.name} />
        <DishDescription text={dish.description} />
        <DishQuantitySelector />
        <AddToCartButton onClick={handleAddToCart} />
      </div>
    </section>
  );
}

export default DishDetailLayout;