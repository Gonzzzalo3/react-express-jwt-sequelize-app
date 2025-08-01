import { useNavigate } from "react-router-dom";
import ActionButton from "../buttons/ActionButton";

function DishCard({ id, title, description, image }) {
  const navigate = useNavigate();

  return (
    <div className="bg-[#404040] rounded-lg shadow-md w-72 overflow-hidden">
      <img src={image} alt={title} className="w-full h-40 object-cover" />

      <div className="p-4 space-y-2">
        {/* Nombre del plato */}
        <h2 className="text-white text-xl font-bold">{title}</h2>

        {/* Descripción */}
        <p className="text-gray-200 text-sm">{description}</p>

        {/* Botón de detalles */}
        <ActionButton
          label="Detalles"
          variant="primary"
          onClick={() => navigate(`/menu/${id}`)}
          className="w-auto mt-2"
        />
      </div>
    </div>
  );
}

export default DishCard;