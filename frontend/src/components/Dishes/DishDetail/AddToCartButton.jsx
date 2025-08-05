// Importa el contexto del carrito y el botón de acción reutilizable
import { useCart } from "../../../contexts/CartContext.jsx";
import ActionButton from "../../buttons/ActionButton.jsx";

// Componente que permite agregar un plato al carrito
// Recibe el objeto `dish`, una cantidad opcional y un callback externo opcional
function AddToCartButton({ dish, quantity = 1, onClick }) {
  // Obtiene la función `addItem` desde el contexto del carrito
  const { addItem } = useCart();

  // Maneja el clic en el botón
  const handleClick = () => {
    // Crea el objeto que se va a agregar al carrito, incluyendo la cantidad
    const itemToAdd = { ...dish, quantity };

    // Log para depuración (puedes quitarlo en producción)
    console.log("Item que añado al carrito:", itemToAdd);

    // Agrega el ítem al carrito usando el contexto
    addItem(itemToAdd);

    // Si se proporciona un callback externo, lo ejecuta
    if (onClick) {
      onClick(); // ← útil para cerrar modales, mostrar feedback, etc.
    }
  };

  return (
    // Botón reutilizable con estilos personalizados
    <ActionButton
      label={`Agregar ${quantity}`}       // Texto dinámico según la cantidad
      variant="primary"                   // Usa el estilo "primary" definido en ActionButton
      onClick={handleClick}               // Ejecuta la lógica de agregar al carrito
      className="mt-8 w-full md:w-1/2 text-lg shadow-md" // Estilos responsivos y visuales
    />
  );
}

// Exporta el componente para su uso en otras partes de la aplicación
export default AddToCartButton;