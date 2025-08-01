import { useCart } from "../../../contexts/CartContext.jsx";
import ActionButton from "../../buttons/ActionButton.jsx";

function AddToCartButton({ dish }) {
  const { addItem } = useCart();

  const handleClick = () => {
    const itemToAdd = { ...dish, quantity: 1 };
    console.log("Item que añado al carrito:", itemToAdd);
    addItem(itemToAdd);
  };

  return (
    <ActionButton
      label="Agregar al carrito"
      variant="primary"
      onClick={handleClick}
      className="mt-8 w-full md:w-1/2 text-lg shadow-md"
    />
  );
}

export default AddToCartButton;
