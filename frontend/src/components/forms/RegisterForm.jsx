import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import LoginLink from "../auth/LoginLink.jsx";
import SelectField from "../inputs/SelectField.jsx";
import { useState } from "react";

function RegisterForm({ onSubmit }) {

  const [step, setStep] = useState(1);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  return (
    <form className="space-y-6">
      {step === 1 && <StepOne />}
      {step === 2 && <StepTwo />}

      <div className="flex justify-between gap-4 mt-4">
        {step > 1 && (
          <ActionButton
            label="Volver"
            variant="secondary"
            onClick={handleBack}
          />

        )}
        {step < 2 ? (
          <ActionButton
            label="Siguiente"
            variant="primary"
            onClick={handleNext}
          />
        ) : (
          <ActionButton label="Registrarse" variant="primary" type="submit" />
        )}
    
      </div>

      <LoginLink/>
    </form>
  );
}

function StepOne() {
  return (
    <div className="space-y-4">
      <InputField label="Nombres" name="names" />
      <InputField label="Apellidos" name="lastnames" />
      <SelectField label="Género" name="gender" options={["Masculino", "Femenino", "Otro"]}/>
      <InputField label="Fecha de nacimiento" name="bornDate" type="date" />
    </div>
  );
}

function StepTwo() {
  return (
    <div className="space-y-4">
      <InputField label="Usuario" name="user" />
      <InputField label="Contraseña" name="pass" type="password"/>
      <InputField label="Repita su contraseña" name="passValidation" type="password"/>
      <InputField label="Correo electrónico" name="email" type="email" />
    </div>
  );
}

export default RegisterForm;
