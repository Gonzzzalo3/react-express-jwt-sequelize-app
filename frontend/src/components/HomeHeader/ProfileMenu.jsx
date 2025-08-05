// Importa hooks de React para manejar estado, referencias y efectos
import { useState, useRef, useEffect } from "react";

// Importa ícono de usuario desde Heroicons
import { UserIcon } from "@heroicons/react/24/outline";

// Importa herramientas de navegación
import { Link, useNavigate } from "react-router-dom";

// Componente que representa el menú desplegable del perfil de usuario
function ProfileMenu() {
  // Estado para controlar si el menú está abierto
  const [open, setOpen] = useState(false);

  // Referencia al contenedor del menú para detectar clics fuera
  const menuRef = useRef(null);

  // Hook para redireccionar
  const navigate = useNavigate();

  // Función que maneja el cierre de sesión
  const handleLogout = () => {
    localStorage.removeItem("token"); // Elimina el token de sesión
    navigate("/login"); // Redirige al login
  };

  // Efecto que cierra el menú si se hace clic fuera del contenedor
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false); // Cierra el menú
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Componente interno para mostrar una línea divisoria
  const Divider = () => (
    <div className="h-px bg-gray-200 dark:bg-gray-700 mx-3 my-1" />
  );

  // Renderiza el botón de perfil y el menú desplegable
  return (
    <div className="relative" ref={menuRef}>
      {/* Botón que abre/cierra el menú */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Abrir menú de perfil"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#AAF0D1] hover:bg-[#9BEAC3] text-gray-900 dark:text-white shadow-sm transition-colors cursor-pointer"
      >
        <UserIcon className="w-8 h-8" />
      </button>

      {/* Menú desplegable */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded shadow-lg z-50 border border-gray-200 dark:border-gray-700">
          {/* Opción: Configuración */}
          <Link
            to="/configuration"
            className="block px-4 py-1.5 text-sm text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            onClick={() => setOpen(false)}
          >
            ⚙️ Configuración
          </Link>

          <Divider />

          {/* Opción: Historial */}
          <Link
            to="/history"
            className="block px-4 py-1.5 text-sm text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            onClick={() => setOpen(false)}
          >
            📜 Historial
          </Link>

          <Divider />

          {/* Opción: Cerrar sesión */}
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-1.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900 transition-colors cursor-pointer"
          >
            🔓 Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default ProfileMenu;