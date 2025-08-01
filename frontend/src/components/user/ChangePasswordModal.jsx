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

  const handleChange = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = form;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Todos los campos son obligatorios");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      await onSuccess(currentPassword, newPassword);
      setSuccess(true);
      setError("");
      setTimeout(onCancel, 1500);
    } catch (err) {
      // Aquí llega el 401 del backend o cualquier otro error
      const msg = err.response?.data?.error || "Error al cambiar contraseña";
      setError(msg);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <form
        className="bg-gray-900 p-6 rounded-lg w-full max-w-sm space-y-4"
        onSubmit={handleSubmit}
      >
        <h3 className="text-lg font-semibold text-white">Change Password</h3>

        <input
          type="password"
          placeholder="Current password"
          value={form.currentPassword}
          onChange={(e) =>
            handleChange("currentPassword", e.target.value)
          }
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
        />
        <input
          type="password"
          placeholder="New password"
          value={form.newPassword}
          onChange={(e) => handleChange("newPassword", e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
        />
        <input
          type="password"
          placeholder="Confirm new password"
          value={form.confirmPassword}
          onChange={(e) =>
            handleChange("confirmPassword", e.target.value)
          }
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
        />

        {error && <p className="text-red-400 text-sm">{error}</p>}
        {success && (
          <p className="text-green-400 text-sm">
            Contraseña actualizada correctamente
          </p>
        )}

        <div className="flex justify-end gap-4">
          <ActionButton
            label="Cancel"
            variant="secondary"
            onClick={onCancel}
          />
          <ActionButton
            label="Update"
            type="submit"
            variant="primary"
          />
        </div>
      </form>
    </div>
  );
}

export default ChangePasswordModal;