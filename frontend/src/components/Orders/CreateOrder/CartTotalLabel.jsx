// Componente que muestra el total a pagar en el carrito
function CartTotalLabel({ total }) {
  return (
    // Párrafo con estilos visuales:
    // - Texto grande y en negrita
    // - Color adaptado al modo claro/oscuro
    <p className="text-lg font-bold text-gray-900 dark:text-white">
      Total a pagar:{" "}
      <span className="text-blue-600 dark:text-blue-400">
        S/. {total.toFixed(2)} {/* Muestra el total con dos decimales */}
      </span>
    </p>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default CartTotalLabel;