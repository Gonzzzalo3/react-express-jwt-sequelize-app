import { Link } from "react-router-dom";

function PasswordRecoveryLink({ className = "" }) {
  return (
    <div className={`text-sm text-gray-500 dark:text-gray-300 text-center ${className}`}>
      <Link to="/login" className="hover:underline">
        ¿Ya tienes cuenta? Inicia sesión
      </Link>
    </div>
  );
}

export default PasswordRecoveryLink;