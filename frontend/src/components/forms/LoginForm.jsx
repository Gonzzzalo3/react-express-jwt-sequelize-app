import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import PasswordRecoveryLink from "../auth/PasswordRecoveryLink.jsx";

function LoginForm({ onSubmit }) {
  return (
      <form onSubmit={onSubmit}>
        {/* Inputs */}
        <div className="space-y-4">
          <InputField label="Usuario" name="username" />
          <InputField label="Contraseña" name="password" type="password" />
        </div>

        {/* Enlace de recuperación */}
        <PasswordRecoveryLink className="text-left text-sm ml-1 mb-6" />

        {/* Botones */}
        <div className="flex flex-col gap-2">
          <ActionButton label="Iniciar sesión" variant="primary" />
          <ActionButton label="Registrarse" variant="secondary" />
        </div>
      </form>
  );
}

export default LoginForm;
