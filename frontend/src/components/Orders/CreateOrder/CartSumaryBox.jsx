// Importa los subcomponentes que conforman el resumen del carrito
import CartTotalLabel from "./CartTotalLabel";     // Muestra el total a pagar
import CartItemCount from "./CartItemCount";       // Muestra la cantidad de ítems
import CartItemList from "./CartItemList";         // Lista los nombres de los ítems
import CartNote from "./CartNote";                 // Muestra una nota informativa
import PayActionButton from "./PayActionButton";   // Botón para confirmar el pedido

// Componente que representa el resumen del carrito en una caja lateral
function CartSummaryBox({ total, items = [], onConfirm }) {
  // Calcula la cantidad total de ítems
  const itemCount = items.length;

  // Renderiza la caja de resumen
  return (
    <aside className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-6 w-full md:w-[320px] h-fit sticky top-6 space-y-4">
      {/* Total a pagar */}
      <CartTotalLabel total={total} />

      {/* Cantidad de ítems */}
      <CartItemCount count={itemCount} />

      {/* Lista de ítems */}
      <CartItemList items={items} />

      {/* Nota informativa */}
      <CartNote />

      {/* Botón para confirmar el pedido */}
      <PayActionButton onClick={onConfirm} />
    </aside>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default CartSummaryBox;