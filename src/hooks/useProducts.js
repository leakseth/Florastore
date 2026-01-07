
import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';

export function useProducts(featured = false) {
  const [products, setProducts] = useState([]);   // ✅ now defined
  const [loading, setLoading] = useState(true);   // ✅ now defined

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const baseRef = collection(db, 'products');

        const q = featured
          ? query(baseRef, where('featured', '==', true))
          : baseRef;

        const snapshot = await getDocs(q);

        setProducts(
          snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }))
        );
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [featured]);

  return { products, loading };
}
