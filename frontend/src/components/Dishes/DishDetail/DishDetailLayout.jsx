// Importa el hook useState de React para manejar estado local
import { useState } from "react";

// Importa los componentes que conforman la vista del detalle del plato
import DishImage from "./DishImage"; // Muestra la imagen del plato
import DishTitle from "./DishTitle"; // Muestra el nombre del plato
import DishDescription from "./DishDescription"; // Muestra la descripción del plato
import DishQuantitySelector from "./DishQuantitySelector"; // Permite seleccionar la cantidad deseada
import AddToCartButton from "./AddToCartButton"; // Botón para añadir el plato al carrito
import Divider from "../../Divider/Divider"; // Línea divisoria visual entre secciones

// Componente principal que muestra los detalles completos de un plato
function DishDetailLayout({ dish }) {
  // Estado local para controlar la cantidad seleccionada del plato
  const [quantity, setQuantity] = useState(1);

  // Función que se ejecuta al hacer clic en "Añadir al carrito"
  const handleAddToCart = () => {
    alert("¡Pedido añadido al carrito!"); // Muestra una alerta simple
  };

  // Validación: si no hay datos suficientes del plato, muestra un mensaje de error
  if (!dish || !dish.image_url || !dish.name) {
    return (
      <section className="p-6 text-center text-gray-500 dark:text-gray-400">
        <p>Detalles del plato no disponibles. 🤷‍♂️</p>
      </section>
    );
  }

  // Renderiza el layout con los datos del plato
  return (
    <section className="flex flex-col md:flex-row gap-10 p-6">
      {/* Imagen del plato */}
      <DishImage src={dish.image_url} alt={dish.name} />

      {/* Contenedor de los detalles del plato */}
      <div className="flex-1 flex flex-col justify-center space-y-4">
        <div>
          {/* Título del plato */}
          <DishTitle name={dish.name} />

          {/* Precio del plato, formateado con dos decimales */}
          <p className="text-lg font-semibold text-orange-600 dark:text-orange-400 mt-1">
            S/.{" "}
            {typeof dish.price === "number"
              ? dish.price.toFixed(2) // Si es número, lo formatea directamente
              : Number(dish.price || 0).toFixed(2)}
          </p>
        </div>

        {/* Línea divisoria */}
        <Divider />

        {/* Descripción del plato */}
        <DishDescription text={dish.description} />

        {/* Otra línea divisoria */}
        <Divider />

        {/* Selector de cantidad */}
        <DishQuantitySelector
          quantity={quantity} // Valor actual
          onQuantityChange={setQuantity} // Función para actualizar el valor
        />

        {/* Botón para añadir al carrito */}
        <AddToCartButton
          dish={dish} // Datos del plato
          quantity={quantity} // Cantidad seleccionada
          className="cursor-pointer" // Estilo adicional
          onClick={handleAddToCart} // Acción al hacer clic
        />
      </div>
    </section>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default DishDetailLayout;