import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-3">
      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
      <div className="flex-1">
        <h4 className="font-bold dark:text-white">{item.name}</h4>
        <p className="text-pink-600">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-700 rounded-full px-3 py-1">
        <button onClick={() => updateQty(item.id, -1)} className="dark:text-white hover:text-pink-500 transition">
          <Minus size={16}/>
        </button>
        <span className="font-medium dark:text-white">{item.qty}</span>
        <button onClick={() => updateQty(item.id, 1)} className="dark:text-white hover:text-pink-500 transition">
          <Plus size={16}/>
        </button>
      </div>
      <button 
        onClick={() => removeFromCart(item.id)} 
        className="text-slate-400 hover:text-red-500 transition"
      >
        <Trash2 size={20}/>
      </button>
    </div>
  );
}