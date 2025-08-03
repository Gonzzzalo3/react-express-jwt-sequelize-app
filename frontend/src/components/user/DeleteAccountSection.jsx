import { useState } from "react";
import ActionButton from "../buttons/ActionButton";
import ConfirmationModal from "./ConfirmationModal";

function DeleteAccountSection({ onDelete }) {
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    setOpen(false);
    onDelete(); // ← Ejecuta la lógica real
  };

  return (
    <>
      <ActionButton
        label="Eliminar mi cuenta"
        variant="danger"
        onClick={() => setOpen(true)}
      />
      {open && (
        <ConfirmationModal
          title="¿Eliminar cuenta?"
          description="Esta acción no se puede deshacer."
          onCancel={() => setOpen(false)}
          onConfirm={handleConfirm}
        />
      )}
    </>
  );
}

export default DeleteAccountSection;