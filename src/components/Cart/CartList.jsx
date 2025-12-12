import CartItem from "./CardItem";

function CartList({ items, onRemove, onUpdateQuantity }) {
  return (
    <ul className="cart-list">
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={onRemove}
          onUpdateQuantity={onUpdateQuantity}
        />
      ))}
    </ul>
  );
}

export default CartList;
