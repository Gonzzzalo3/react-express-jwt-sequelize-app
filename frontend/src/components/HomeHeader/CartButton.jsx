// Importa el ícono del carrito desde Heroicons
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

// Importa el componente Link para navegación interna
import { Link } from "react-router-dom";

// Componente que representa el botón para acceder al carrito de compras
function CartButton() {
  return (
    // Enlace que redirige a la página del carrito
    <Link
      to="/cart" // Ruta destino
      className="flex items-center gap-2 px-4 py-3 bg-[#AAF0D1] hover:bg-[#9BEAC3] text-gray-900 dark:text-white rounded-md shadow-sm transition-colors"
      aria-label="Abrir carrito" // Mejora accesibilidad para lectores de pantalla
    >
      {/* Ícono del carrito */}
      <ShoppingCartIcon className="w-6 h-6" />

      {/* Texto del botón */}
      <span className="text-base font-semibold">Carrito</span>
    </Link>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default CartButton;