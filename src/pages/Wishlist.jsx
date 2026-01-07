
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-serif font-bold mb-10">
        My Wishlist ❤️
      </h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-500 mb-4">
            Your wishlist is empty
          </p>
          <Link to="/shop" className="text-pink-600 underline">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
}
