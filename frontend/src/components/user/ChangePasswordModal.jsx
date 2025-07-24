import { useState } from "react";
import ActionButton from "../buttons/ActionButton";

function ChangePasswordModal({ onCancel, onSuccess }) {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    onSuccess();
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
          onChange={(e) => handleChange("currentPassword", e.target.value)}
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
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
        />
        <div className="flex justify-end gap-4">
          <ActionButton label="Cancel" variant="secondary" onClick={onCancel} />
          <ActionButton label="Update" type="submit" variant="primary" />
        </div>
      </form>
    </div>
  );
}

export default ChangePasswordModal;