import ActionButton from "../buttons/ActionButton.jsx";
import { useNavigate } from "react-router-dom";

function SuccessResetCard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 text-center">
      <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
        ¡Contraseña actualizada!
      </h2>

      <p className="text-base text-gray-600 dark:text-gray-400 max-w-md mx-auto">
        Tu contraseña se ha restablecido correctamente. Ya podés iniciar sesión y continuar usando la plataforma con normalidad.
      </p>

      <ActionButton
        label="Ir al login"
        variant="primary"
        onClick={() => navigate("/login")}
      />
    </div>
  );
}

export default SuccessResetCard;