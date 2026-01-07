
import { useState, useMemo } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const ITEMS_PER_PAGE = 8;

export default function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);

  /* ✅ FILTER */
  const filtered = useMemo(() => {
    return products.filter(
      p =>
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === 'All' || p.category === category)
    );
  }, [search, category]);

  /* ✅ SORT */
  const sorted = useMemo(() => {
    if (sort === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sort === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [filtered, sort]);

  /* ✅ PAGINATION */
  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);

  const paginated = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return sorted.slice(start, start + ITEMS_PER_PAGE);
  }, [sorted, page]);

  /* ✅ RESET PAGE WHEN FILTER CHANGES */
  const handleCategory = (val) => {
    setCategory(val);
    setPage(1);
  };

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleSort = (val) => {
    setSort(val);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="bg-pink-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-800">
            Shop Flowers
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our beautiful collection of fresh flowers for every occasion.
          </p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* ✅ FILTER BAR */}
        
        <div className="
          bg-white p-6 rounded-2xl shadow-sm
          flex flex-col md:flex-row gap-4 mb-12
        ">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search flowers..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="
                  w-full px-4 py-3 pr-10
                  border rounded-xl
                  focus:ring-2 focus:ring-pink-500
                  outline-none
                "
              />
              {search && (
                <button
                  type="button"
                  onClick={() => handleSearch('')}
                  className="
                    absolute right-3 top-1/2 -translate-y-1/2
                    text-slate-400 hover:text-slate-600 text-lg
                  "
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Category */}
          <div className="relative w-full md:w-48">
            <select
              value={category}
              onChange={(e) => handleCategory(e.target.value)}
              className="
                appearance-none w-full px-4 py-3
                border rounded-xl bg-white
                focus:ring-2 focus:ring-pink-500
                outline-none cursor-pointer
              "
            >
              <option value="All">All Categories</option>
              <option value="Valentine">Valentine</option>
              <option value="Birthday">Birthday</option>
              <option value="Wedding">Wedding</option>
            </select>
            <span className="
              absolute right-3 top-1/2 -translate-y-1/2
              text-slate-400 pointer-events-none
            ">
              ▾
            </span>
          </div>

          {/* Sort */}
          <div className="relative w-full md:w-48">
            <select
              value={sort}
              onChange={(e) => handleSort(e.target.value)}
              className="
                appearance-none w-full px-4 py-3
                border rounded-xl bg-white
                focus:ring-2 focus:ring-pink-500
                outline-none cursor-pointer
              "
            >
              <option value="">Sort by</option>
              <option value="price-asc">Price ↑ Low → High</option>
              <option value="price-desc">Price ↓ High → Low</option>
            </select>
            <span className="
              absolute right-3 top-1/2 -translate-y-1/2
              text-slate-400 pointer-events-none
            ">
              ▾
            </span>
          </div>
        </div>


        {/* ✅ PRODUCTS */}
        {paginated.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            No products found
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {paginated.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* ✅ PAGINATION CONTROLS */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-16">

            <button
              onClick={() => setPage(p => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg border
                disabled:opacity-40 hover:bg-slate-100"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded-full font-medium
                  ${
                    page === i + 1
                      ? 'bg-pink-600 text-white'
                      : 'border hover:bg-slate-100'
                  }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setPage(p => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-lg border
                disabled:opacity-40 hover:bg-slate-100"
            >
              Next
            </button>

          </div>
        )}
      </div>
    </div>
  );
}
