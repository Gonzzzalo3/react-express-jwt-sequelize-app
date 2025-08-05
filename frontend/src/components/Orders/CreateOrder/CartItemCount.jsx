// Componente que muestra la cantidad total de ítems en el carrito
function CartItemCount({ count }) {
  return (
    // Párrafo con estilos adaptativos:
    // - Tamaño de texto pequeño
    // - Color gris claro en modo claro, gris más tenue en modo oscuro
    <p className="text-sm text-gray-600 dark:text-gray-400">
      Ítems en carrito: {count} {/* Muestra la cantidad actual */}
    </p>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default CartItemCount;