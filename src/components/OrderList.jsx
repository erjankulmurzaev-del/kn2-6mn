import OrderItem from "./OrderItem";

function OrderList({
  orders,
  total,
  search,
  setSearch,
  selectedOrders,
  addOrder,
  isLoading,
  isError,
  refetch,
}) {
  const isSelected = (id) =>
    selectedOrders.some((order) => order.id === id);

  return (
    <section className="block">
      <div className="block-title">
        <h3>Все заказы</h3>
        <span>{total}</span>
      </div>

      <input
        className="search"
        type="text"
        placeholder="Поиск заказа..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {isLoading && <p className="message">Загрузка...</p>}

      {isError && (
        <div className="message">
          <p>Ошибка загрузки данных</p>
          <button onClick={() => refetch()}>Повторить</button>
        </div>
      )}

      {!isLoading && !isError && orders.length === 0 && (
        <p className="message">Заказы не найдены</p>
      )}

      {!isLoading &&
        !isError &&
        orders.map((order) => (
          <OrderItem
            key={order.id}
            order={order}
            isSelected={isSelected(order.id)}
            onAdd={addOrder}
          />
        ))}
    </section>
  );
}

export default OrderList;
