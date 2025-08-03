import { useNavigate } from "react-router-dom";
import ActionButton from "../buttons/ActionButton";

function DishCard({ id, title, description, image }) {
  const navigate = useNavigate();

  return (
    <div className="bg-[#404040] rounded-lg shadow-md w-72 overflow-hidden flex flex-col min-h-[360px]">
      <img src={image} alt={title} className="w-full h-40 object-cover" />

      <div className="flex flex-col flex-grow p-4 justify-between">
        <div className="flex flex-col flex-grow">
          <h2 className="text-white text-xl font-bold">{title}</h2>
          <p className="text-gray-200 text-sm mt-1 flex-grow">
            {description}
          </p>
        </div>

        <div className="pt-4">
          <ActionButton
            label="Detalles"
            variant="primary"
            onClick={() => navigate(`/menu/${id}`)}
            className="w-full cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

export default DishCard;