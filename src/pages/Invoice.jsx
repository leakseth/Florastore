
import { useParams } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';

export default function Invoice() {
  const { id } = useParams();
  const { orders } = useOrders();
  const { user } = useAuth();

  if (!user || !orders) {
    return <p className="p-6">Loading invoice...</p>;
  }

  const order = orders.find(
    o =>
      (String(o.id) === id ||
        `ORD-${String(o.id)}` === id)
        && o.userId === user.uid
  );

  if (!order) {
    return (
      <p className="p-6 text-red-600">
        Access denied – order not found.
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <h1 className="text-3xl font-bold mb-4">Invoice</h1>

      <p>Status: <strong>{order.status}</strong></p>

      <h3 className="font-bold mt-4">Shipping</h3>
      <p>{order.shipping.name}</p>
      <p>{order.shipping.phone}</p>
      <p>{order.shipping.address}</p>

      <hr className="my-4" />

      {order.items.map(item => (
        <div key={item.id} className="flex justify-between">
          <span>{item.name} × {item.qty}</span>
          <span>${(item.price * item.qty).toFixed(2)}</span>
        </div>
      ))}

      <p className="text-xl font-bold text-right mt-4">
        Total: ${order.total.toFixed(2)}
      </p>

      <button
        onClick={() => window.print()}
        className="mt-6 bg-pink-600 text-white px-6 py-3 rounded-full print:hidden"
      >
        Download PDF
      </button>
    </div>
  );
}