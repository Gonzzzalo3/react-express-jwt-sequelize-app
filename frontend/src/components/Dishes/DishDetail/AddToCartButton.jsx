import ActionButton from "../../buttons/ActionButton";

function AddToCartButton({ onClick }) {
  return (
    <ActionButton
      label="Agregar al carrito"
      variant="primary"
      onClick={onClick}
      className="mt-8 w-full md:w-1/2 text-lg shadow-md"
    />
  );
}

export default AddToCartButton;