import OrderProductItem from "./OrderProductItem";

function OrderProductList({ products }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Productos</h2>
      {products.map((p) => (
        <OrderProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}

export default OrderProductList;