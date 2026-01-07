
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../hooks/useWishlist';
import {
  ShoppingCart,
  ArrowLeft,
  Star,
  Heart,
  Check,
  X
} from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../context/ToastContext';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [activeImage, setActiveImage] = useState(product?.images[0]);
  const [reviews, setReviews] = useState(
    JSON.parse(localStorage.getItem(`reviews-${id}`)) || []
  );
  const [reviewText, setReviewText] = useState('');

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const isWishlisted = wishlist.some(p => p.id === product.id);

  const submitReview = () => {
    if (!reviewText.trim()) return;
    const updated = [...reviews, reviewText];
    setReviews(updated);
    localStorage.setItem(`reviews-${id}`, JSON.stringify(updated));
    setReviewText('');
  };

  return (
    <div className="max-w-7xl mx-auto p-6">

      <Link to="/shop" className="flex items-center gap-2 text-pink-600 mb-6">
        <ArrowLeft size={18} /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Images */}
        <div>
          <img
            src={activeImage}
            className="w-full h-[420px] object-cover rounded-2xl shadow"
          />

          <div className="flex gap-3 mt-4">
            {product.images.map(img => (
              <button
                key={img}
                onClick={() => setActiveImage(img)}
                className={`border rounded-xl ${
                  activeImage === img ? 'border-pink-600' : ''
                }`}
              >
                <img src={img} className="w-16 h-16 object-cover rounded-xl" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <span className="text-pink-500 uppercase text-sm">{product.category}</span>
          <h1 className="text-4xl font-bold mt-2">{product.name}</h1>

          <div className="flex items-center gap-2 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className={i < Math.round(product.rating)
                  ? 'text-yellow-400'
                  : 'text-slate-300'}
                fill={i < Math.round(product.rating) ? 'currentColor' : 'none'}
              />
            ))}
            <span className="text-sm text-slate-500">
              ({product.reviewsCount} reviews)
            </span>
          </div>

          <p className="text-3xl text-pink-600 font-bold mt-4">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-slate-600 mt-4">{product.description}</p>

          <div className="mt-4 flex items-center gap-2">
            {product.inStock ? (
              <>
                <Check className="text-green-500" size={18} />
                <span className="text-green-600">In Stock</span>
              </>
            ) : (
              <>
                <X className="text-red-500" size={18} />
                <span className="text-red-600">Out of Stock</span>
              </>
            )}
          </div>

          <button
            onClick={() => {
              addToCart(product);
              showToast('✅ Product added to cart');
            }}
            className="bg-pink-600 text-white px-6 py-3 rounded-xl font-bold"
          >
            Add to Cart
          </button>
          
          <button
            onClick={() => toggleWishlist(product)}
            className="mt-3 w-full border py-3 rounded-xl flex justify-center gap-2"
          >
            <Heart
              size={18}
              className={isWishlisted ? 'text-pink-600 fill-pink-600' : ''}
            />
            {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-12 mt-16">
        <div>
          <h3 className="text-xl font-bold mb-3">What’s Included</h3>
          <ul className="space-y-2">
            {product.details.map(d => (
              <li key={d} className="flex items-center gap-2">
                <Check size={16} className="text-pink-500" /> {d}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-3">Care Tips</h3>
          <p className="text-slate-600">{product.careTips}</p>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-20 max-w-3xl">
        <h3 className="text-2xl font-bold mb-4">Customer Reviews</h3>

        {reviews.length === 0 && (
          <p className="text-slate-500">No reviews yet.</p>
        )}

        <ul className="space-y-3 mb-6">
          {reviews.map((r, i) => (
            <li key={i} className="border p-4 rounded-xl">{r}</li>
          ))}
        </ul>

        <textarea
          className="w-full border rounded-xl p-3 mb-3"
          placeholder="Write your review..."
          value={reviewText}
          onChange={e => setReviewText(e.target.value)}
        />

        <button
          onClick={submitReview}
          className="bg-pink-600 text-white px-6 py-3 rounded-full"
        >
          Submit Review
        </button>
      </section>

      {/* Related */}
      <section className="mt-24">
        <h3 className="text-2xl font-bold mb-6">Related Products</h3>

        <div className="grid md:grid-cols-4 gap-6">
          {relatedProducts.map(p => (
            <Link
              to={`/product/${p.id}`}
              key={p.id}
              className="border rounded-xl p-4 hover:shadow-md"
            >
              <img
                src={p.images[0]}
                className="h-40 w-full object-cover rounded-lg"
              />
              <h4 className="mt-3 font-medium">{p.name}</h4>
              <p className="text-pink-600 font-bold">${p.price}</p>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
