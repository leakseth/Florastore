
import { useEffect, useState } from 'react';

export function useWishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlist(saved);
  }, []);

  const toggleWishlist = (product) => {
    const exists = wishlist.some(p => p.id === product.id);
    const updated = exists
      ? wishlist.filter(p => p.id !== product.id)
      : [...wishlist, product];

    setWishlist(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  };

  return { wishlist, toggleWishlist };
}
