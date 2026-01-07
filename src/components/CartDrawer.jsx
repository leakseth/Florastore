
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function CartDrawer({ open, onClose }) {
  const { cart, increaseQty, decreaseQty, removeFromCart, totalPrice } = useCart();
  // Close drawer if cart is empty
  useEffect(() => {
    if (cart.length === 0) onClose();
  }, [cart]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 h-full w-80 bg-white z-50 p-6 flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg">🛒 Cart</h2>
              <button onClick={onClose}><X /></button>
            </div>

            {/* Cart Content */}
            <div className="flex-1 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-slate-500">Cart is empty.</p>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />

                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-pink-600">
                          ${item.price} × {item.qty}
                        </p>

                        {/* Qty buttons */}
                        <div className="flex items-center gap-2 mt-1">
                          
                            <button
                            onClick={() => decreaseQty(item.id)}
                            disabled={item.qty === 1}
                            className={`border px-2 py-1 rounded
                                ${item.qty === 1 ? 'opacity-40 cursor-not-allowed' : ''}`}
                            >
                            <Minus size={14} />
                            </button>

                          <span>{item.qty}</span>

                          <button
                            onClick={() => increaseQty(item.id)}
                            className="border px-2 py-1 rounded"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      
                      <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700"
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer / Total + Checkout */}
            {cart.length > 0 && (
              <div className="border-t pt-4 mt-4">
                <p className="flex justify-between font-bold mb-4">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </p>

                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="block w-full bg-pink-600 text-white text-center py-3 rounded-full font-bold hover:bg-pink-700 transition"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
