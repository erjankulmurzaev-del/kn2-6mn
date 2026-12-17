import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useOrdersStore } from "./store";
import Header from "./components/Header";
import OrderList from "./components/OrderList";
import MyOrders from "./components/MyOrders";

function App() {
  const [search, setSearch] = useState("");

  const selectedOrders = useOrdersStore((state) => state.selectedOrders);
  const addOrder = useOrdersStore((state) => state.addOrder);
  const removeOrder = useOrdersStore((state) => state.removeOrder);
  const clearOrders = useOrdersStore((state) => state.clearOrders);

  const { data: orders = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=15");

      if (!response.ok) {
        throw new Error("Ошибка загрузки");
      }

      return response.json();
    },
  });

  const filteredOrders = orders.filter((order) =>
    order.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header />

      <main className="container">
        <h2>Выбирай заказы и начинай работать</h2>

        <div className="orders">
          <OrderList
            orders={filteredOrders}
            total={orders.length}
            search={search}
            setSearch={setSearch}
            selectedOrders={selectedOrders}
            addOrder={addOrder}
            isLoading={isLoading}
            isError={isError}
            refetch={refetch}
          />

          <MyOrders
            selectedOrders={selectedOrders}
            removeOrder={removeOrder}
            clearOrders={clearOrders}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
