
import { Link } from 'react-router-dom';
import { Truck, Heart, Leaf, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="bg-pink-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-800">
            About Florastore
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Delivering fresh flowers, beautiful moments, and unforgettable
            memories to your loved ones.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9"
            alt="Flowers"
            className="rounded-3xl shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-serif font-bold mb-4">
              Our Story
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Florastore was founded with one simple mission: to make
              gifting flowers easy, affordable, and meaningful. We believe
              flowers speak a universal language — love, gratitude, and joy.
            </p>
            <p className="text-slate-600 leading-relaxed">
              From birthdays to weddings, anniversaries to just‑because
              moments, our carefully curated bouquets help you express
              what words sometimes cannot.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-serif font-bold">
            What We Believe In
          </h2>
          <p className="text-slate-500 mt-4">
            Our core values guide everything we do.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <Value
            icon={<Heart />}
            title="Made With Love"
            text="Every bouquet is hand‑crafted with care, passion, and attention to detail."
          />
          <Value
            icon={<Leaf />}
            title="Fresh & Sustainable"
            text="We source flowers directly from trusted farms to ensure freshness and quality."
          />
          <Value
            icon={<Truck />}
            title="Fast Delivery"
            text="Reliable same‑day and next‑day delivery so your moments arrive on time."
          />
          <Value
            icon={<Users />}
            title="Customer First"
            text="Your happiness matters. We go the extra mile to exceed expectations."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto bg-slate-900 text-white rounded-[3rem] py-16 px-8">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Share Love Through Flowers
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Join thousands of happy customers who trust Florastore for
            their special moments.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-pink-600 px-12 py-5 rounded-full text-xl font-bold
              hover:bg-white hover:text-pink-600 transition shadow-2xl"
          >
            Shop Now
          </Link>
        </div>
      </section>

    </div>
  );
}

/* VALUE CARD COMPONENT */
function Value({ icon, title, text }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
      <div className="flex justify-center mb-4 text-pink-600">
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-slate-500 text-sm">{text}</p>
    </div>
  );
}
