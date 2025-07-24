// /components/Orders/CreateOrder/PayActionButton.jsx
import { useNavigate } from "react-router-dom";
import ActionButton from "../../buttons/ActionButton";

function PayActionButton() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/cart/form");
  };

  return (
    <ActionButton
      label="Confirmar pedido"
      variant="success"
      onClick={handleClick}
      className="w-full text-base mt-4"
    />
  );
}

export default PayActionButton;