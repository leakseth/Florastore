
import { createContext, useContext, useEffect, useState } from 'react';

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem('orders') || '[]')
  );

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // ✅ ADD THIS FUNCTION
  const addOrder = (order) => {
    setOrders(prev => [...prev, order]);
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);
