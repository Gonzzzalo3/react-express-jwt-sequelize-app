import { useNavigate } from "react-router-dom";
import ActionButton from "../buttons/ActionButton";

function DishCard({ id, title, description, image }) {
  const navigate = useNavigate();

  return (
    <div className="bg-[#404040] rounded-lg shadow-md w-72 overflow-hidden flex flex-col">
      <img src={image} alt={title} className="w-full h-40 object-cover" />

      <div className="flex flex-col justify-between flex-grow p-4">
        <div>
          <h2 className="text-white text-xl font-bold">{title}</h2>
          <p className="text-gray-200 text-sm mt-1">{description}</p>
        </div>

        <div className="mt-4">
          <ActionButton
            label="Detalles"
            variant="primary"
            onClick={() => navigate(`/menu/${id}`)}
            className="w-auto cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

export default DishCard;