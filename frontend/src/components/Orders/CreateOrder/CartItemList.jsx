function CartItemList({ items }) {
  return (
    <ul className="text-sm text-gray-700 dark:text-gray-300 list-disc pl-4">
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
export default CartItemList;