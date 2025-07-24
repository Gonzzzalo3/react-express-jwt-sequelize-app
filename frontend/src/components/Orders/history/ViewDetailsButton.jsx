import ActionButton from "../../buttons/ActionButton";
import { useNavigate } from "react-router-dom";

function ViewDetailsButton({ id }) {
  const navigate = useNavigate();

  return (
    <ActionButton
      label="Ver detalles"
      onClick={() => navigate(`/history/${id}`)}
      variant="primary"
    />
  );
}

export default ViewDetailsButton;