
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white p-8 rounded-2xl text-center max-w-sm"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          >
            <CheckCircle size={48} className="text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold mt-4">Order Successful</h2>
            <p className="text-slate-500 mt-2">
              Thank you for your purchase!
            </p>

            <button
              onClick={onClose}
              className="mt-6 bg-pink-600 text-white px-6 py-3 rounded-full"
            >
              Continue Shopping
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
