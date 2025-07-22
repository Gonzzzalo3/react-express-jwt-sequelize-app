import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";

function VerificationForm({ onSubmit, onBack }) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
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
          required
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <ActionButton
          label="Volver"
          variant="secondary"
          onClick={onBack}
        />

        <ActionButton
          label="Siguiente"
          type="submit"
          variant="primary"
        />
      </div>
    </form>
  );
}

export default VerificationForm;