import { useState } from "react";
import ActionButton from "../buttons/ActionButton";
import ConfirmationModal from "./ConfirmationModal";

function DeleteAccountSection() {
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    setOpen(false);
    alert("Account deleted (simulado)");
  };

  return (
    <>
      <ActionButton
        label="Delete my account"
        variant="danger"
        onClick={() => setOpen(true)}
      />
      {open && (
        <ConfirmationModal
          title="Delete account?"
          description="This action cannot be undone."
          onCancel={() => setOpen(false)}
          onConfirm={handleConfirm}
        />
      )}
    </>
  );
}

export default DeleteAccountSection;