import { useState } from "react";
import ActionButton from "../buttons/ActionButton";

function ChangePasswordModal({ onCancel, onSuccess }) {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Actualiza el estado del formulario
  const handleChange = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setError(""); // Limpia errores al escribir
  };

  // Maneja el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = form;

    // Validaciones básicas
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Todos los campos son obligatorios");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      await onSuccess(currentPassword, newPassword); // Llama a la función externa
      setSuccess(true);
      setError("");
      setTimeout(onCancel, 1500); // Cierra el modal tras éxito
    } catch (err) {
      const msg = err.response?.data?.error || "Error al cambiar contraseña";
      setError(msg);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <form
        className="bg-gray-900 p-6 rounded-lg w-full max-w-sm space-y-4"
        onSubmit={handleSubmit}
        aria-label="Formulario para cambiar contraseña"
      >
        <h3 className="text-lg font-semibold text-white">Cambiar contraseña</h3>

        {/* Campo: contraseña actual */}
        <input
          type="password"
          placeholder="Contraseña actual"
          value={form.currentPassword}
          onChange={(e) => handleChange("currentPassword", e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
          required
        />

        {/* Campo: nueva contraseña */}
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={form.newPassword}
          onChange={(e) => handleChange("newPassword", e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
          required
        />

        {/* Campo: confirmar nueva contraseña */}
        <input
          type="password"
          placeholder="Confirmar nueva contraseña"
          value={form.confirmPassword}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
          required
        />

        {/* Mensajes de error o éxito */}
        {error && <p className="text-red-400 text-sm">{error}</p>}
        {success && (
          <p className="text-green-400 text-sm">
            Contraseña actualizada correctamente
          </p>
        )}

        {/* Botones de acción */}
        <div className="flex justify-end gap-4">
          <ActionButton label="Cancelar" variant="secondary" onClick={onCancel} />
          <ActionButton label="Actualizar" type="submit" variant="primary" />
        </div>
      </form>
    </div>
  );
}

export default ChangePasswordModal;