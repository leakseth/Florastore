
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    name: '',
    phone: '',
    address: '',
  });

  const placeOrder = () => {
    if (!shipping.name || !shipping.phone || !shipping.address) {
      alert('Please fill all shipping fields');
      return;
    }

    if (!cart.length) {
      alert('Cart is empty');
      return;
    }

    const orderId = `ORD-${Date.now()}`;

    const newOrder = {
      id: orderId,
      userId: user.uid,
      items: cart,                 // ✅ FIXED
      total: totalPrice,           // ✅ FIXED
      shipping,
      status: 'Paid',
      createdAt: new Date().toISOString(),
    };

    console.log('NEW ORDER:', newOrder); // ✅ debug

    addOrder(newOrder);   // ✅ now works
    clearCart();
    navigate(`/invoice/${orderId}`);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-10">

      {/* SHIPPING */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Shipping</h2>

        <input
          className="border p-3 w-full mb-3"
          placeholder="Name"
          value={shipping.name}
          onChange={e =>
            setShipping({ ...shipping, name: e.target.value })
          }
        />

        <input
          className="border p-3 w-full mb-3"
          placeholder="Phone"
          value={shipping.phone}
          onChange={e =>
            setShipping({ ...shipping, phone: e.target.value })
          }
        />

        <textarea
          className="border p-3 w-full"
          placeholder="Address"
          value={shipping.address}
          onChange={e =>
            setShipping({ ...shipping, address: e.target.value })
          }
        />
      </div>

      {/* SUMMARY */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Summary</h2>

        {cart.map(i => (
          <p key={i.id}>
            {i.name} × {i.qty}
          </p>
        ))}

        <p className="mt-4 font-bold">
          Total: ${totalPrice.toFixed(2)}
        </p>

        <button
          onClick={placeOrder}
          className="mt-6 w-full bg-pink-600 text-white py-4 rounded-xl font-bold hover:bg-pink-700"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
