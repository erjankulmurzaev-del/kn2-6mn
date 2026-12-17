function MyOrders({ selectedOrders, removeOrder, clearOrders }) {
  function handleClear() {
    if (window.confirm("Очистить все выбранные заказы?")) {
      clearOrders();
    }
  }

  return (
    <section className="block">
      <div className="block-title">
        <h3>Мои заказы</h3>
        <span>{selectedOrders.length}</span>
      </div>

      {selectedOrders.length === 0 ? (
        <p className="message">У вас пока нет выбранных заказов</p>
      ) : (
        <>
          {selectedOrders.map((order) => (
            <div className="order" key={order.id}>
              <div>
                <h4>{order.title}</h4>
                <p>Заказ №{order.id}</p>
              </div>

              <button
                className="remove-button"
                onClick={() => removeOrder(order.id)}
              >
                Отказаться
              </button>
            </div>
          ))}

          <button className="clear-button" onClick={handleClear}>
            Очистить всё
          </button>
        </>
      )}
    </section>
  );
}

export default MyOrders;
