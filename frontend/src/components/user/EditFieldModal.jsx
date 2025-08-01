import { useState } from "react";
import ActionButton from "../buttons/ActionButton";

const labels = {
  name: "First Name",
  last_name: "Last Name",
  username: "Username",
  email: "Email",
  gender: "Gender",
  birthdate: "Birthdate",
};

function EditFieldModal({ field, value, user, onCancel, onSave }) {
  const [text, setText] = useState(value);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      [field]: text,
    };

    onSave(updatedUser); // 👈 enviamos todo el perfil actualizado
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <form
        className="bg-gray-900 p-6 rounded-lg w-full max-w-sm space-y-4"
        onSubmit={handleSubmit}
      >
        <h3 className="text-lg font-semibold text-white">
          Edit {labels[field] || field}
        </h3>
        <input
          type={
            field === "email"
              ? "email"
              : field === "birthdate"
              ? "date"
              : "text"
          }
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 text-white rounded border border-gray-700"
        />
        <div className="flex justify-end gap-4">
          <ActionButton label="Cancel" variant="secondary" onClick={onCancel} />
          <ActionButton label="Save" type="submit" variant="primary" />
        </div>
      </form>
    </div>
  );
}

export default EditFieldModal;