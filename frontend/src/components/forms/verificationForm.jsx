import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import { verifyAccount } from "../../services/LoginService.js";

function VerificationForm() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");

    try {
      await verifyAccount(code);
      setStatus("Cuenta verificada correctamente.");
      navigate("/");
    } catch (err) {
      const msg = err?.response?.data?.error || "Error al verificar";
      setError(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Verificación de cuenta
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Te enviamos un código a tu correo electrónico.
            <br className="md:hidden" />
            Ingresa el código para activar tu cuenta.
          </p>
        </div>

        <InputField
          label="Código de verificación"
          name="verificationCode"
          placeholder="Ej. 123456"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />

        {error && (
          <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
            {error}
          </p>
        )}

        {status && (
          <p className="text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-2 rounded">
            {status}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <ActionButton
          label="Volver"
          variant="secondary"
          onClick={() => navigate("/login")}
        />
        <ActionButton label="Siguiente" type="submit" variant="primary" />
      </div>
    </form>
  );
}

export default VerificationForm;