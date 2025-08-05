import { useState } from "react";
import ActionButton from "../buttons/ActionButton";
import ConfirmationModal from "./ConfirmationModal";

function DeleteAccountSection({ onDelete }) {
  const [open, setOpen] = useState(false);

  // Maneja la confirmación del modal
  const handleConfirm = () => {
    setOpen(false);      // Cierra el modal
    onDelete();          // Ejecuta la lógica de eliminación
  };

  return (
    <>
      {/* Botón para iniciar la acción */}
      <ActionButton
        label="Eliminar mi cuenta"
        variant="danger"
        onClick={() => setOpen(true)}
      />

      {/* Modal de confirmación */}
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