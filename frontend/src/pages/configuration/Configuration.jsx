import { useState, useEffect } from "react";
import {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
} from "../../services/userService";

import HomeHeader from "../../components/HomeHeader/HomeHeader";
import ProfileOverview from "../../components/user/ProfileOverview";
import InfoGrid from "../../components/user/InfoGrid";
import EditFieldModal from "../../components/user/EditFieldModal";
import ChangePasswordModal from "../../components/user/ChangePasswordModal";
import DeleteAccountSection from "../../components/user/DeleteAccountSection";

function ConfigurationPage() {
  const [user, setUser] = useState(null);
  const [editingField, setEditingField] = useState(null);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔄 Obtener datos reales del usuario
  useEffect(() => {
    getProfile()
      .then(({ data }) => setUser(data))
      .catch((err) => {
        console.error("Error al cargar perfil:", err);
        setError("No se pudo cargar el perfil.");
      })
      .finally(() => setLoading(false));
  }, []);

  // 🧩 Guardar campo editado
  const handleSaveField = async (field, value) => {
    try {
      const updatedFields = { [field]: value };
      const res = await updateProfile(updatedFields);
      setUser(res.data.user);
      setEditingField(null);
    } catch (err) {
      console.error("Error al actualizar campo:", err);
      alert("No se pudo guardar el cambio.");
    }
  };

  // 🔐 Cambiar contraseña
  const handlePasswordChange = async (currentPassword, newPassword) => {
    try {
      await changePassword(currentPassword, newPassword);
      setShowPwd(false);
      alert("Contraseña actualizada correctamente.");
    } catch (err) {
      console.error("Error al cambiar contraseña:", err);
      alert(err.response?.data?.error || "No se pudo cambiar la contraseña.");
    }
  };

  // 🗑️ Eliminar cuenta
  const handleDeleteAccount = async () => {
    if (!confirm("¿Estás seguro de que querés eliminar tu cuenta?")) return;
    try {
      await deleteAccount();
      alert("Cuenta eliminada correctamente.");
      // Redirigir al login o home
    } catch (err) {
      console.error("Error al eliminar cuenta:", err);
      alert("No se pudo eliminar la cuenta.");
    }
  };

  // 🌀 Loading
  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        <p className="text-gray-400">Cargando perfil…</p>
      </main>
    );
  }

  // ❌ Error
  if (error || !user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        <p className="text-red-500">{error || "Error al cargar datos."}</p>
      </main>
    );
  }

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
          <DeleteAccountSection onDelete={handleDeleteAccount} />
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
            onSuccess={handlePasswordChange}
          />
        )}
      </div>
    </main>
  );
}

export default ConfigurationPage;