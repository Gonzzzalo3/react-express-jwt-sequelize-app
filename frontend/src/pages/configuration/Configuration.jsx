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
  // Hook para redireccionar entre rutas
  const navigate = useNavigate();

  // Estado para almacenar los datos del usuario
  const [user, setUser] = useState(null);

  // Estado para saber qué campo se está editando
  const [editingField, setEditingField] = useState(null);

  // Valor temporal del campo que se está editando
  const [inputValue, setInputValue] = useState("");

  // Estado para mostrar el modal de cambio de contraseña
  const [showPwd, setShowPwd] = useState(false);

  // Estado de carga inicial mientras se obtiene el perfil
  const [loading, setLoading] = useState(true);

  // Estado para mostrar errores de carga
  const [error, setError] = useState(null);

  // Efecto que se ejecuta al montar el componente para obtener el perfil del usuario
  useEffect(() => {
    getProfile()
      .then(({ data }) => setUser(data)) // Guarda los datos del usuario
      .catch((err) => {
        console.error("Error al cargar perfil:", err);
        setError("No se pudo cargar el perfil."); // Muestra mensaje de error
      })
      .finally(() => setLoading(false)); // Finaliza el estado de carga
  }, []);

  // Guarda el campo editado en el perfil del usuario
  const handleSaveField = async () => {
    try {
      const updatedUser = { ...user, [editingField]: inputValue }; // Actualiza el campo editado
      const res = await updateProfile(updatedUser); // Envía los datos al backend
      setUser(res.data.user); // Actualiza el estado con los nuevos datos
      setEditingField(null); // Cierra el modal
      setInputValue(""); // Limpia el input
    } catch (err) {
      console.error("Error al actualizar campo:", err);
      alert(err.response?.data?.error || "No se pudo guardar el cambio."); // Muestra error
    }
  };

  // Maneja el cambio de contraseña
  const handlePasswordChange = async (currentPassword, newPassword) => {
    await changePassword(currentPassword, newPassword);
    console.log("Contraseña actualizada");
  };

  // Maneja la eliminación de la cuenta del usuario
  const handleDeleteAccount = async () => {
    if (!confirm("¿Estás seguro de que querés eliminar tu cuenta?")) return;
    try {
      await deleteAccount(); // Elimina la cuenta desde el backend
      alert("Cuenta eliminada correctamente.");
      localStorage.removeItem("token"); // Elimina el token local
      navigate("/login"); // Redirige al login
    } catch (err) {
      console.error("Error al eliminar cuenta:", err);
      alert("No se pudo eliminar la cuenta.");
    }
  };

  // Opciones disponibles para el campo de género
  const genderOptions = ["masculino", "femenino", "otro"];

  // Muestra pantalla de carga mientras se obtiene el perfil
  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        <p className="text-gray-400">Cargando perfil…</p>
      </main>
    );
  }

  // Muestra mensaje de error si no se pudo cargar el perfil
  if (error || !user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        <p className="text-red-500">{error || "Error al cargar datos."}</p>
      </main>
    );
  }

  // Render principal de la página de configuración
  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Encabezado de la página */}
      <HomeHeader />

      {/* Contenido principal */}
      <div className="w-full max-w-5xl mx-auto px-6 py-8 space-y-8">
        {/* Vista general del perfil con opciones de edición */}
        <ProfileOverview
          user={user}
          onEditField={(f) => {
            setEditingField(f); // Abre el modal de edición
            setInputValue(user[f]); // Carga el valor actual del campo
          }}
          onChangePwd={() => setShowPwd(true)} // Abre el modal de contraseña
        />

        {/* Sección con la información editable del usuario */}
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

        {/* Sección para eliminar la cuenta */}
        <section>
          <DeleteAccountSection onDelete={handleDeleteAccount} />
        </section>
      </div>

      {/* Modal para editar campos individuales */}
      {editingField && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 p-4 rounded-md shadow-lg w-full max-w-sm space-y-3">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              Editar {editingField}
            </h3>

            {/* Si el campo es género, muestra un select */}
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
              // Para otros campos, muestra un input de texto
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
              />
            )}

            {/* Botones para cancelar o guardar cambios */}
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

      {/* Modal para cambiar la contraseña */}
      {showPwd && (
        <ChangePasswordModal
          onCancel={() => setShowPwd(false)}
          onSuccess={handlePasswordChange}
        />
      )}

      {/* Pie de página */}
      <Footer />
    </main>
  );
}

export default ConfigurationPage;