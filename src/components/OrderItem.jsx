function OrderItem({ order, isSelected, onAdd }) {
  return (
    <div className="order">
      <div>
        <h4>{order.title}</h4>
        <p>Заказ №{order.id}</p>
      </div>

      <button disabled={isSelected} onClick={() => onAdd(order)}>
        {isSelected ? "Уже выбрано" : "Взять в работу"}
      </button>
    </div>
  );
}

export default OrderItem;
