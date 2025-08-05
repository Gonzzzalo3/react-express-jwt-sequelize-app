// Importa el hook de navegación de React Router
import { useNavigate } from "react-router-dom";

// Importa el componente reutilizable de botón
import ActionButton from "../../buttons/ActionButton";

function PayActionButton() {
  // Inicializa la función de navegación
  const navigate = useNavigate();

  // Maneja el clic redirigiendo al formulario del carrito
  const handleClick = () => {
    navigate("/cart/form");
  };

  return (
    // Botón con estilo "success", texto base y ancho completo
    <ActionButton
      label="Confirmar pedido"
      variant="success"
      onClick={handleClick}
      className="w-full text-base mt-4"
    />
  );
}

export default PayActionButton;