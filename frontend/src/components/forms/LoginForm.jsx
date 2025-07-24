import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import PasswordRecoveryLink from "../auth/PasswordRecoveryLink.jsx";
import { useState } from "react";

function LoginForm({ onSubmit }) {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Inputs */}
      <div className="space-y-4">
        <InputField
          label="Usuario"
          name="username"
          value={form.username}
          onChange={(e) => handleChange("username", e.target.value)}
        />
        <InputField
          label="Contraseña"
          name="password"
          type="password"
          value={form.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />
      </div>

      {/* Enlace de recuperación */}
      <PasswordRecoveryLink className="text-left text-sm ml-1 mb-6" />

      {/* Botones */}
      <div className="flex flex-col gap-2">
        <ActionButton label="Iniciar sesión" type="submit" variant="primary" />
        <ActionButton label="Registrarse" variant="secondary" />
      </div>
    </form>
  );
}

export default LoginForm;
