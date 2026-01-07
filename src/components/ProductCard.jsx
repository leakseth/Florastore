
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, hideCart }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [imgIndex, setImgIndex] = useState(0);

  const imageSrc =
    product.images?.[imgIndex] ||
    product.images?.[0] ||
    product.image ||
    '/placeholder.jpg';

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-xl shadow hover:shadow-lg transition block"
    >
      <div className="relative overflow-hidden">

        <img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          className="h-48 w-full object-cover
            transition-all duration-500
            group-hover:blur-[0.5px] group-hover:scale-[1.03]"
        />

        {/* Wishlist button (stop navigation) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault(); // ✅ IMPORTANT
            toggleWishlist(product);
          }}
          className={`absolute top-2 right-2 p-2 rounded-full
            ${
              isWishlisted(product.id)
                ? 'bg-pink-600 text-white'
                : 'bg-white/80'
            }`}
        >
          <Heart
            size={16}
            fill={isWishlisted(product.id) ? 'currentColor' : 'none'}
          />
        </button>

      </div>

      <div className="p-4">
        <h3 className="font-bold">{product.name}</h3>
        <p className="text-pink-600 font-bold">${product.price}</p>

        {!hideCart && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault(); // ✅ prevents navigation
              addToCart(product);
            }}
            className="mt-3 w-full bg-pink-600 text-white py-2 rounded"
          >
            Add to Cart
          </button>
        )}
      </div>
    </Link>
  );
}
