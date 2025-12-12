function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <li className="cart-item">
      <div className="info">
        <img src={item.image} alt={item.title} />
        <div className="item-info">
          <h4>{item.title.substring(0, 30)}...</h4>
          <p>${item.price.toFixed(2)}</p>
          <div className="quantity-controls">
            <button onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
          </div>
        </div>
      </div>
      <button className="remove-btn" onClick={() => onRemove(item.id)}>
        O'chirish
      </button>
    </li>
  );
}

export default CartItem;
