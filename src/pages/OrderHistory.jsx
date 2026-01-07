
import { useOrders } from '../context/OrderContext';
import { Link } from 'react-router-dom';

export default function OrderHistory() {
  const { orders } = useOrders();

  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>
        <p className="text-slate-500">
          You have no orders yet.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-4 text-pink-600 underline"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      <ul className="space-y-6">
        {orders.map(order => (
          <li
            key={order.id}
            className="border rounded-xl p-6"
          >
            <p className="font-medium">
              Order #{order.id}
            </p>
            <p className="text-slate-500">
              Total: ${order.total}
            </p>
            <Link
              to={`/invoice/${order.id}`}
              className="text-pink-600 underline mt-2 inline-block"
            >
              View Invoice
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
