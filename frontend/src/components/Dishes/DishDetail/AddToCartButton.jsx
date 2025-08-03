// AddToCartButton.jsx
import { useCart } from "../../../contexts/CartContext.jsx";
import ActionButton from "../../buttons/ActionButton.jsx";

function AddToCartButton({ dish, quantity = 1, onClick }) {
  const { addItem } = useCart();

  const handleClick = () => {
    const itemToAdd = { ...dish, quantity };
    console.log("Item que añado al carrito:", itemToAdd);
    addItem(itemToAdd);

    if (onClick) {
      onClick(); // ← ejecuta el callback externo
    }
  };

  return (
    <ActionButton
      label={`Agregar ${quantity}`}
      variant="primary"
      onClick={handleClick}
      className="mt-8 w-full md:w-1/2 text-lg shadow-md"
    />
  );
}

export default AddToCartButton;