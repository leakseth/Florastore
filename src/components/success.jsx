
import { useEffect, useState } from 'react';
import OrderSuccessModal from '../components/OrderSuccessModal';
import { useCart } from '../context/CartContext';

export default function Success() {
  const [open, setOpen] = useState(true);
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return <OrderSuccessModal open={open} onClose={() => setOpen(false)} />;
}
