// Componente que muestra una nota informativa sobre el proceso de pago
function CartNote() {
  return (
    // Párrafo con estilos visuales:
    // - Tamaño de texto extra pequeño
    // - Estilo cursiva para diferenciarlo como nota
    // - Color gris claro adaptado al modo claro/oscuro
    <p className="text-xs italic text-gray-500 dark:text-gray-400">
      El pago se confirma al finalizar el pedido.
    </p>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default CartNote;