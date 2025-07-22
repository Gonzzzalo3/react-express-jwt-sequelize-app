import ActionButton from "../buttons/ActionButton.jsx";
import { useNavigate } from "react-router-dom";

function SuccessRegister() {
  const navigate = useNavigate();

  return (
    <div className="rounded-lg px-8 py-10 text-center space-y-6 shadow">
      <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-white">
        ¡Registro completado!
      </h2>

      <p className="text-base text-center text-gray-600 dark:text-gray-400 max-w-md mx-auto">
        Tu cuenta fue creada con éxito. Ya puedes iniciar sesión y comenzar a
        usar la plataforma.
      </p>

      <ActionButton
        label="Ir al login"
        variant="primary"
        onClick={() => navigate("/login")}
      />
    </div>
  );
}

export default SuccessRegister;
