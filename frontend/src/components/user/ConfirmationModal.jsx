import ActionButton from "../buttons/ActionButton";

function ConfirmationModal({ title, description, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div
        className="bg-gray-900 p-6 rounded-lg w-full max-w-sm space-y-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        {/* Título del modal */}
        <h3 id="modal-title" className="text-lg font-semibold text-white">
          {title}
        </h3>

        {/* Descripción del modal */}
        <p id="modal-description" className="text-sm text-gray-400">
          {description}
        </p>

        {/* Botones de acción */}
        <div className="flex justify-end gap-4">
          <ActionButton label="Cancelar" variant="secondary" onClick={onCancel} />
          <ActionButton label="Eliminar" variant="danger" onClick={onConfirm} />
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;