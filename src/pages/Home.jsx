
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import featuredProducts from '../data/featuredProducts';
import {
  ArrowRight,
  Gift,
  Heart,
  Star,
  Truck,
  Leaf,
  RefreshCcw
} from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

export default function Home() {
  // ✅ Firestore products only
  const { products } = useProducts(true);

  const categories = [
    {
      name: 'Birthday',
      icon: Gift,
      img: 'https://imgs.search.brave.com/wgxMxiOwRB3dgtgOXpzKxs5IerBjCmXAi1JyAuOqWt0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ4/OTEyOTIzOS9waG90/by9mcmFtZS13cmVh/dGgtb2YtcGluay1w/ZW9ueS1mbG93ZXJz/LXdpdGgtY29weS1z/cGFjZS1mb3ItdGV4/dC1vbi1waW5rLWJh/Y2tncm91bmQtZmxh/dC1sYXktdG9wLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1r/VUlObGVHZy1qM29K/UkxoQkRRX0FVeGd2/bXRuNHlGWlYyQUhW/b1BMcUg4PQ',
      path: '/shop?category=birthday',
    },
    {
      name: 'Wedding',
      icon: Heart,
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400',
      path: '/shop?category=wedding',
    },
    {
      name: 'Valentine',
      icon: Star,
      img: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=400',
      path: '/shop?category=valentine',
    },
  ];

  return (
    <div className="bg-white text-slate-900">

      {/* HERO SECTION */}
      <section className="relative h-screen bg-pink-50 flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="bg-pink-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">
              Limited Time Event
            </span>

            <h1 className="text-5xl md:text-7xl font-serif font-bold mt-6 leading-tight">
              Spring <br />
              <span className="text-pink-600">Flash Sale</span>
            </h1>

            <p className="text-lg text-slate-600 mt-6 max-w-lg">
              Save up to <span className="font-bold text-slate-900">30% OFF</span>{' '}
              on handcrafted bouquets made with love and care.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-8 bg-slate-900 text-white px-10 py-4 rounded-full text-lg hover:bg-pink-600 transition shadow-xl"
            >
              Claim Discount
            </Link>
          </div>

          <img
            src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800"
            alt="Floral promotion"
            loading="lazy"
            className="hidden md:block rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 h-[520px] object-cover"
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-serif font-bold text-center mb-12">
          Shop by Occasion
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={cat.path}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-lg"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
                  <div className="bg-pink-600 p-2 rounded-lg">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">{cat.name}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl font-serif font-bold mb-4">
              Featured Arrivals
            </h2>
            <p className="text-slate-500 mb-12">
              Handpicked favorites our customers love.
            </p>
          </div>

          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                hideCart
              />
            ))}
          </div>

        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-10 text-center">
        <div>
          <Truck className="mx-auto text-pink-600" size={36} />
          <h3 className="font-bold mt-4">Same‑Day Delivery</h3>
          <p className="text-slate-500">Fast & reliable nationwide shipping</p>
        </div>
        <div>
          <Leaf className="mx-auto text-pink-600" size={36} />
          <h3 className="font-bold mt-4">Fresh From Farm</h3>
          <p className="text-slate-500">Picked daily for maximum freshness</p>
        </div>
        <div>
          <RefreshCcw className="mx-auto text-pink-600" size={36} />
          <h3 className="font-bold mt-4">Money‑Back Guarantee</h3>
          <p className="text-slate-500">Love it or get your money back</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-[3rem] py-16 px-8 text-white">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Ready to make someone's day?
          </h2>

          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Over 10,000 happy customers trust us for their special moments.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-3 bg-pink-600 px-12 py-5 rounded-full text-xl font-bold hover:bg-white hover:text-pink-600 transition transform hover:scale-110 shadow-2xl"
          >
            Shop Now <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}