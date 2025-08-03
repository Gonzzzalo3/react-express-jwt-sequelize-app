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
import ChangePasswordModal from "../../components/user/ChangePasswordModal";
import DeleteAccountSection from "../../components/user/DeleteAccountSection";
import Footer from "../../components/HomeHeader/Footer";

function ConfigurationPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editingField, setEditingField] = useState(null);
  const [inputValue, setInputValue] = useState("");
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

  const handleSaveField = async () => {
    try {
      const updatedUser = { ...user, [editingField]: inputValue };
      const res = await updateProfile(updatedUser);
      setUser(res.data.user);
      setEditingField(null);
      setInputValue("");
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

  const genderOptions = ["masculino", "femenino", "otro"];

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

      <div className="w-full max-w-5xl mx-auto px-6 py-8 space-y-8">
        <ProfileOverview
          user={user}
          onEditField={(f) => {
            setEditingField(f);
            setInputValue(user[f]);
          }}
          onChangePwd={() => setShowPwd(true)}
        />

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Tu información</h2>
          <InfoGrid
            user={user}
            onEditField={(f) => {
              setEditingField(f);
              setInputValue(user[f]);
            }}
          />
        </section>

        <section>
          <DeleteAccountSection onDelete={handleDeleteAccount} />
        </section>
      </div>

      {/* Modal embebido */}
      {editingField && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 p-4 rounded-md shadow-lg w-full max-w-sm space-y-3">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              Editar {editingField}
            </h3>

            {editingField === "gender" ? (
              <select
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
              >
                {genderOptions.map((option) => (
                  <option key={option} value={option}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
              />
            )}

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setEditingField(null)}
                className="px-3 py-1.5 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded hover:bg-gray-400 dark:hover:bg-gray-600 text-sm transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveField}
                className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm transition"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {showPwd && (
        <ChangePasswordModal
          onCancel={() => setShowPwd(false)}
          onSuccess={handlePasswordChange}
        />
      )}
      <Footer/>
    </main>
  );
}

export default ConfigurationPage;