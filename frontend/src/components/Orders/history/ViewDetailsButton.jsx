import ActionButton from "../../buttons/ActionButton"; // Botón reutilizable
import { useNavigate } from "react-router-dom";        // Hook para navegación

function ViewDetailsButton({ id }) {
  const navigate = useNavigate();

  return (
    // Botón que redirige a la vista de detalles de la orden
    <ActionButton
      label="Ver detalles"
      onClick={() => navigate(`/history/${id}`)}
      variant="primary"
    />
  );
}

export default ViewDetailsButton;