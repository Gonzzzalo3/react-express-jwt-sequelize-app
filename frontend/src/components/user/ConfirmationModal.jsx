import ActionButton from "../buttons/ActionButton";

function ConfirmationModal({ title, description, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-gray-900 p-6 rounded-lg w-full max-w-sm space-y-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm text-gray-400">{description}</p>
        <div className="flex justify-end gap-4">
          <ActionButton label="Cancel" variant="secondary" onClick={onCancel} />
          <ActionButton label="Delete" variant="danger" onClick={onConfirm} />
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;