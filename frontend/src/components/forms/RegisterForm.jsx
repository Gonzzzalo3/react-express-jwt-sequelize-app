import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../inputs/InputField.jsx";
import SelectField from "../inputs/SelectField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import LoginLink from "../auth/LoginLink.jsx";
import { registerUser, loginUser } from "../../services/LoginService.js";

function RegisterForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    names: "",
    lastnames: "",
    gender: "",
    bornDate: "",
    user: "",
    pass: "",
    passValidation: "",
    email: "",
  });

  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
    setStatus("");
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep((prev) => prev + 1);
  };

  const handleBack = (e) => {
    e.preventDefault();
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");

    if (form.pass !== form.passValidation) {
      setError("Las contraseñas no coinciden");
      return;
    }

    const payload = {
      name: form.names.trim(),
      last_name: form.lastnames.trim(),
      gender: form.gender,
      birthdate: form.bornDate,
      username: form.user.trim(),
      password: form.pass,
      email: form.email.trim(),
    };

    try {
      await registerUser(payload);
      console.log("✅ Usuario registrado");

      const loginPayload = {
        username: payload.username,
        password: payload.password,
      };

      const user = await loginUser(loginPayload); // 👈 no destructures .data
      console.log("✅ Login automático exitoso:", user);

      if (!user || typeof user.token !== "string") {
        throw new Error("No se recibió token en el login");
      }

      localStorage.setItem("token", user.token);
      navigate("/verification");
    } catch (error) {
      console.error("❌ Error en registro/login:", error);
      const msg =
        error?.response?.data?.error || error.message || "Error al registrar";
      setError(msg);
    }
  };

  return (
    <form
      className="space-y-6"
      onSubmit={step === 2 ? handleSubmit : undefined}
    >
      {step === 1 && <StepOne form={form} onChange={handleChange} />}
      {step === 2 && <StepTwo form={form} onChange={handleChange} />}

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

      <LoginLink />
    </form>
  );
}

function StepOne({ form, onChange }) {
  return (
    <div className="space-y-4">
      <InputField
        label="Nombres"
        name="names"
        value={form.names}
        onChange={(e) => onChange("names", e.target.value)}
      />
      <InputField
        label="Apellidos"
        name="lastnames"
        value={form.lastnames}
        onChange={(e) => onChange("lastnames", e.target.value)}
      />
      <SelectField
        label="Género"
        name="gender"
        value={form.gender}
        options={["Masculino", "Femenino", "Otro"]}
        onChange={(e) => onChange("gender", e.target.value)}
      />
      <InputField
        label="Fecha de nacimiento"
        name="bornDate"
        type="date"
        value={form.bornDate}
        onChange={(e) => onChange("bornDate", e.target.value)}
      />
    </div>
  );
}

function StepTwo({ form, onChange }) {
  return (
    <div className="space-y-4">
      <InputField
        label="Usuario"
        name="user"
        value={form.user}
        onChange={(e) => onChange("user", e.target.value)}
      />
      <InputField
        label="Contraseña"
        name="pass"
        type="password"
        value={form.pass}
        onChange={(e) => onChange("pass", e.target.value)}
      />
      <InputField
        label="Repita su contraseña"
        name="passValidation"
        type="password"
        value={form.passValidation}
        onChange={(e) => onChange("passValidation", e.target.value)}
      />
      <InputField
        label="Correo electrónico"
        name="email"
        type="email"
        value={form.email}
        onChange={(e) => onChange("email", e.target.value)}
      />
    </div>
  );
}

export default RegisterForm;
