import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editingField, setEditingField] = useState(null);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProfile()
      .then(({ data }) => setUser(data))
      .catch((err) => {
        console.error("Error al cargar perfil:", err);
        setError("No se pudo cargar el perfil.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSaveField = async (updatedUser) => {
    try {
      const res = await updateProfile(updatedUser);
      setUser(res.data.user);
      setEditingField(null);
    } catch (err) {
      console.error("Error al actualizar campo:", err);
      alert(err.response?.data?.error || "No se pudo guardar el cambio.");
    }
  };

  const handlePasswordChange = async (currentPassword, newPassword) => {
    await changePassword(currentPassword, newPassword);
    console.log("Contraseña actualizada");
  };

  const handleDeleteAccount = async () => {
    if (!confirm("¿Estás seguro de que querés eliminar tu cuenta?")) return;
    try {
      await deleteAccount();
      alert("Cuenta eliminada correctamente.");
      localStorage.removeItem("token");
      navigate("/login");
    } catch (err) {
      console.error("Error al eliminar cuenta:", err);
      alert("No se pudo eliminar la cuenta.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        <p className="text-gray-400">Cargando perfil…</p>
      </main>
    );
  }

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
        <ProfileOverview
          user={user}
          onEditField={(f) => setEditingField(f)}
          onChangePwd={() => setShowPwd(true)}
        />

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Your Info</h2>
          <InfoGrid user={user} onEditField={(f) => setEditingField(f)} />
        </section>

        <section>
          <DeleteAccountSection onDelete={handleDeleteAccount} />
        </section>

        <section className="pt-6">
          <button
            onClick={handleLogout}
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            Cerrar sesión
          </button>
        </section>

        {editingField && (
          <EditFieldModal
            field={editingField}
            value={user[editingField]}
            user={user} // 👈 enviamos el perfil completo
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
