import OrderProductItem from "./OrderProductItem"; // Componente individual de producto

function OrderProductList({ products }) {
  return (
    <div className="space-y-4">
      {/* Título de la sección */}
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Productos
      </h2>

      {/* Lista de productos */}
      {products.map((p) => (
        <OrderProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}

export default OrderProductList;