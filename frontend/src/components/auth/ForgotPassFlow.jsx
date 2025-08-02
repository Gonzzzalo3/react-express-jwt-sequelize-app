import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import SuccessResetCard from "./SuccessResetCard.jsx";
import {
  requestPasswordReset,
  resetPassword,
  verifyResetCode,
} from "../../services/LoginService.js";

function ForgotPassFlow() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  // Redirige al login después del paso final
  useEffect(() => {
    if (step === 4) {
      const timer = setTimeout(() => {
        navigate("/login");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");

    try {
      // Paso 1: enviar código al correo
      if (step === 1) {
        if (!email.trim()) {
          setError("Por favor ingresa tu correo electrónico");
          return;
        }

        const res = await requestPasswordReset(email);
        console.log("⏩ requestPasswordReset:", res);

        if (res.error) {
          setError(res.error);
        } else if (res.message) {
          setStatus(res.message);
          setStep(2);
        }
      }

      // Paso 2: verificar el código
      else if (step === 2) {
        if (!code.trim()) {
          setError("Por favor ingresa el código recibido");
          return;
        }

        const res = await verifyResetCode({ email, code });

        if (res.error) {
          setError(res.error);
        } else {
          setStatus(res.message); // "Código verificado correctamente"
          setStep(3);
        }
      }

      // Paso 3: restablecer la contraseña
      else if (step === 3) {
        if (newPassword !== confirmPassword) {
          setError("Las contraseñas no coinciden");
          return;
        }

        const res = await resetPassword({ email, code, newPassword });

        if (res.error) {
          setError(res.error);
        } else {
          setStatus("Contraseña actualizada correctamente");
          setStep(4);
        }
      }
    } catch (err) {
      console.error("Error en recuperación:", err);
      const msg =
        err?.response?.data?.error || err.message || "Error inesperado";
      setError(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto mt-8">
      {/* Paso 1 */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
            ¿Olvidaste tu contraseña?
          </h2>
          <p className="text-sm text-center text-gray-600 dark:text-gray-300">
            Ingresa tu correo y te enviaremos un código para restablecerla.
          </p>

          <InputField
            label="Correo electrónico"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@mail.com"
            required
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {status && <p className="text-green-600 text-sm">{status}</p>}

          <div className="flex justify-end pt-4">
            <ActionButton label="Enviar código" variant="primary" type="submit" />
          </div>
        </div>
      )}

      {/* Paso 2 */}
      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
            Verifica tu cuenta
          </h2>
          <p className="text-sm text-center text-gray-600 dark:text-gray-300">
            Ingresa el código que enviamos a <strong>{email}</strong>.
          </p>

          <InputField
            label="Código de verificación"
            name="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="123456"
            required
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {status && <p className="text-green-600 text-sm">{status}</p>}

          <div className="flex justify-between pt-4">
            <ActionButton
              label="Volver"
              variant="secondary"
              onClick={() => setStep(1)}
            />
            <ActionButton label="Confirmar código" variant="primary" type="submit" />
          </div>
        </div>
      )}

      {/* Paso 3 */}
      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
            Restablecer contraseña
          </h2>
          <p className="text-sm text-center text-gray-600 dark:text-gray-300">
            Ingresa una nueva contraseña segura.
          </p>

          <InputField
            label="Nueva contraseña"
            name="newPassword"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Mínimo 8 caracteres"
            required
          />
          <InputField
            label="Confirmar contraseña"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {status && <p className="text-green-600 text-sm">{status}</p>}

          <div className="flex justify-between pt-4">
            <ActionButton
              label="Volver"
              variant="secondary"
              onClick={() => setStep(2)}
            />
            <ActionButton label="Restablecer" variant="primary" type="submit" />
          </div>
        </div>
      )}

      {/* Paso 4 */}
      {step === 4 && <SuccessResetCard />}
    </form>
  );
}

export default ForgotPassFlow;