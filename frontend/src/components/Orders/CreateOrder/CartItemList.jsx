// Componente que muestra una lista de nombres de ítems en el carrito
function CartItemList({ items }) {
  return (
    // Lista con estilos visuales:
    // - Texto pequeño
    // - Color gris adaptado al modo claro/oscuro
    // - Estilo de lista con viñetas (list-disc)
    // - Sangría izquierda para alinear las viñetas
    <ul className="text-sm text-gray-700 dark:text-gray-300 list-disc pl-4">
      {/* Mapea cada ítem y lo muestra como elemento de lista */}
      {items.map((item) => (
        <li key={item.id}>{item.name}</li> // Usa el id como clave única
      ))}
    </ul>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default CartItemList;