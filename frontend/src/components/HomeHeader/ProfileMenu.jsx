import { useState, useRef, useEffect } from "react";
import { UserIcon } from "@heroicons/react/24/outline";
import { Link, useNavigate } from "react-router-dom";

function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Barra divisora personalizada
  const Divider = () => (
    <div className="h-px bg-gray-200 dark:bg-gray-700 mx-3 my-1" />
  );

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Abrir menú de perfil"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#AAF0D1] hover:bg-[#9BEAC3] text-gray-900 dark:text-white shadow-sm transition-colors cursor-pointer"
      >
        <UserIcon className="w-8 h-8" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded shadow-lg z-50 border border-gray-200 dark:border-gray-700">
          <Link
            to="/configuration"
            className="block px-4 py-1.5 text-sm text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            onClick={() => setOpen(false)}
          >
            ⚙️ Configuración
          </Link>
          <Divider />
          <Link
            to="/history"
            className="block px-4 py-1.5 text-sm text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            onClick={() => setOpen(false)}
          >
            📜 Historial
          </Link>
          <Divider />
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

export default ProfileMenu;