import { useState, useRef, useEffect } from "react";

function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // 🧠 Detectar clics fuera del menú para cerrar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div>
      {/* 🟧 Botón hamburguesa */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-md hover:bg-[#FFC4A3] transition-colors"
        aria-label="Abrir menú"
      >
        <svg
          className="w-14 h-14 text-gray-800 dark:text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* 🍊 Panel lateral */}
      {isOpen && (
        <div
          ref={menuRef}
          className="fixed top-0 left-0 w-64 h-full bg-[#FF934F] dark:bg-[#FF934F] shadow-lg z-50 transition-transform duration-300"
        >
          <div className="h-full flex flex-col justify-between p-6 text-white text-xl font-semibold">
            {/* 🔝 Historial */}
            <div className="flex flex-col gap-6">
              <div>
                <a
                  href="/historial"
                  className="text-2xl font-bold hover:underline tracking-wide"
                >
                  Historial
                </a>
                <hr className="mt-2 border-t-2 border-white dark:border-[#FFD4C0] opacity-40" />
              </div>
            </div>

            {/* 🔚 Cerrar sesión */}
            <button
              onClick={() => console.log("Cerrando sesión...")}
              className="text-base px-4 py-2 bg-[#B32525] dark:bg-[#FF6B6B] text-white rounded-md hover:brightness-110 transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HamburgerMenu;