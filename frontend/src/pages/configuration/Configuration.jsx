import { useState } from "react";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import ProfileOverview from "../../components/user/ProfileOverview";
import InfoGrid from "../../components/user/InfoGrid";
import EditFieldModal from "../../components/user/EditFieldModal";
import ChangePasswordModal from "../../components/user/ChangePasswordModal";
import DeleteAccountSection from "../../components/user/DeleteAccountSection";

// Simulación del user recibido de GET /api/user
const initialUser = {
  id: 42,
  name: "Juan",
  last_name: "Pérez",
  username: "juanp",
  email: "juan@example.com",
  gender: "Masculino",
  birthdate: "2004-10-15",
  role: "cliente",
  account_status: "activo",
  created_at: "2023-01-12T10:30:00Z",
  updated_at: "2024-05-20T14:20:00Z",
};

function ConfigurationPage() {
  const [user, setUser] = useState(initialUser);
  const [editingField, setEditingField] = useState(null);
  const [showPwd, setShowPwd] = useState(false);

  const handleSaveField = (field, value) => {
    setUser((u) => ({ ...u, [field]: value }));
    setEditingField(null);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      <HomeHeader />

      <div className="w-full max-w-6xl mx-auto px-8 py-10 space-y-10">
        {/* ► Panel superior */}
        <ProfileOverview
          user={user}
          onEditField={(f) => setEditingField(f)}
          onChangePwd={() => setShowPwd(true)}
        />

        {/* ► Sección Your info */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Your Info</h2>
          <InfoGrid user={user} onEditField={(f) => setEditingField(f)} />
        </section>

        {/* ► Sección Eliminar cuenta */}
        <section>
          <DeleteAccountSection />
        </section>

        {/* ► Modales */}
        {editingField && (
          <EditFieldModal
            field={editingField}
            value={user[editingField]}
            onCancel={() => setEditingField(null)}
            onSave={handleSaveField}
          />
        )}

        {showPwd && (
          <ChangePasswordModal
            onCancel={() => setShowPwd(false)}
            onSuccess={() => {
              setShowPwd(false);
              alert("Contraseña actualizada (simulado)");
            }}
          />
        )}
      </div>
    </main>
  );
}

export default ConfigurationPage;