import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

export default function Cart() {
  const { cart, updateQty, removeFromCart } = useCart();
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center h-96 animate-bounce">
      <ShoppingBag size={64} className="text-gray-300" />
      <p className="mt-4 text-xl dark:text-white">Your cart is empty!</p>
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto dark:text-white">
      <h2 className="text-2xl font-bold mb-6">Your Shopping Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="flex items-center gap-4 border-b py-4 dark:border-slate-700">
          <img src={item.image} className="w-20 h-20 object-cover rounded" />
          <div className="flex-1">
            <h4 className="font-bold">{item.name}</h4>
            <p>${item.price}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => updateQty(item.id, -1)} className="p-1 border rounded"><Minus size={16}/></button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item.id, 1)} className="p-1 border rounded"><Plus size={16}/></button>
          </div>
          <button onClick={() => removeFromCart(item.id)} className="text-red-500"><Trash2/></button>
        </div>
      ))}
      <div className="mt-6 text-right">
        <p className="text-xl">Total: <span className="font-bold text-pink-600">${total.toFixed(2)}</span></p>
        <button className="mt-4 bg-green-500 text-white px-8 py-2 rounded-lg">Checkout</button>
      </div>
    </div>
  );
}