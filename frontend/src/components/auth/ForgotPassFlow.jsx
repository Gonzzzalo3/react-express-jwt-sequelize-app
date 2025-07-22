import { useState } from "react";
import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import SuccessResetCard from "./SuccessResetCard.jsx";

function ForgotPassFlow() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (step === 1) {
      if (email.trim()) setStep(2);
    } else if (step === 2) {
      if (code === "123456") setStep(3);
    } else if (step === 3) {
      if (newPassword === confirmPassword && newPassword.length >= 8) {
        setStep(4);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {step === 1 && (
        <div className="space-y-4">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              ¿Olvidaste tu contraseña?
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 max-w-sm mx-auto">
              Ingresá tu correo electrónico y te enviaremos un código para restablecer tu contraseña.
            </p>
          </div>

          <InputField
            label="Correo electrónico"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ej. usuario@mail.com"
            required
          />

          <div className="flex justify-end pt-4">
            <ActionButton label="Enviar código" variant="primary" type="submit" />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Verifica tu cuenta
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 max-w-sm mx-auto">
              Ingresá el código que te enviamos al correo <strong>{email}</strong>.
            </p>
          </div>

          <InputField
            label="Código de verificación"
            name="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Ej. 123456"
            required
          />

          <div className="flex justify-between pt-4">
            <ActionButton label="Volver" variant="secondary" onClick={() => setStep(1)} />
            <ActionButton label="Confirmar código" variant="primary" type="submit" />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Restablecer contraseña
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 max-w-sm mx-auto">
              Ingresá una nueva contraseña segura.
            </p>
          </div>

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

          <div className="flex justify-between pt-4">
            <ActionButton label="Volver" variant="secondary" onClick={() => setStep(2)} />
            <ActionButton label="Restablecer" variant="primary" type="submit" />
          </div>
        </div>
      )}

      {step === 4 && <SuccessResetCard />}
    </form>
  );
}

export default ForgotPassFlow;