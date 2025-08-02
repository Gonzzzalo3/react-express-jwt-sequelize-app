import { Link } from "react-router-dom";

function PasswordRecoveryLink({ className = "" }) {
  return (
    <div className={`text-sm text-gray-500 dark:text-gray-300 text-center ${className}`}>
      <Link to="/forgot-password" className="hover:underline">
        ¿Olvidaste tu contraseña?
      </Link>
    </div>
  );
}

export default PasswordRecoveryLink