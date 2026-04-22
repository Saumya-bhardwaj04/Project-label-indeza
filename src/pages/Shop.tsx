import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dummyProducts } from '../data/dummyData';
import ProductCard from '../components/product/ProductCard';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'discount';

export default function Shop() {
  const { category } = useParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<number>(10000);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['#E8BCB9', '#6B2737', '#FAF7F2', '#2C2C2C', '#888888', '#E05C5C'];
  const categoryName = category ? category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ') : 'All Products';
  const activeFilterCount = selectedSizes.length + selectedColors.length + (priceRange < 10000 ? 1 : 0);

  const filteredProducts = dummyProducts.filter(p => {
    const matchesPrice = p.price <= priceRange;
    const matchesSize = selectedSizes.length === 0 || selectedSizes.some(sz => p.sizes.includes(sz));
    const matchesColor = selectedColors.length === 0 || selectedColors.some(col => p.colors.includes(col));
    return matchesPrice && matchesSize && matchesColor;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'discount') {
      const aDiscount = (a.mrp - a.price) / a.mrp;
      const bDiscount = (b.mrp - b.price) / b.mrp;
      return bDiscount - aDiscount;
    }
    const aId = Number(a.id.replace(/\D/g, '')) || 0;
    const bId = Number(b.id.replace(/\D/g, '')) || 0;
    return bId - aId;
  });

  const toggleSize = (sz: string) => {
    setSelectedSizes(prev => prev.includes(sz) ? prev.filter(s => s !== sz) : [...prev, sz]);
  };

  const toggleColor = (col: string) => {
    setSelectedColors(prev => prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]);
  };

  const clearAllFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange(10000);
  };

  return (
    <main className="min-h-screen bg-cream pt-6 pb-24">
      <div className="page-container">
        <nav className="flex items-center text-xs font-dmsans text-dark/60 mb-6 md:mb-8">
          <Link to="/" className="hover:text-dark">Home</Link>
          <iconify-icon icon="lucide:chevron-right" class="mx-2"></iconify-icon>
          <span className="text-dark/50">Shop</span>
          <iconify-icon icon="lucide:chevron-right" class="mx-2"></iconify-icon>
          <span className="text-dark font-medium tracking-wide">{categoryName}</span>
        </nav>

        <div className="px-1 md:px-0 py-2 md:py-3 mb-7 md:mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.22em] text-dark/55 font-dmsans mb-2">Curated Edit</span>
              <h1 className="font-playfair text-3xl md:text-5xl font-semibold text-dark mb-2 tracking-tight leading-[0.95]">
                {categoryName}
              </h1>
              <p className="text-sm font-dmsans text-dark/60">
                Showing {sortedProducts.length} products crafted for your style
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:gap-4 lg:justify-end">
              <button
                className="md:hidden inline-flex items-center gap-2 px-4 py-2 text-sm font-dmsans bg-transparent"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <iconify-icon icon="lucide:filter" class="text-base"></iconify-icon> Filters
              </button>

              <div className="hidden md:flex items-center gap-2 px-1 py-1 text-xs tracking-[0.14em] uppercase text-dark/60">
                <iconify-icon icon="lucide:sliders-horizontal" class="text-base"></iconify-icon>
                {activeFilterCount} active filters
              </div>

              <label className="flex items-center gap-2 text-sm font-dmsans text-dark/70 bg-transparent px-1 py-1">
                <span className="text-dark/60">Sort</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent outline-none text-dark font-medium"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="discount">Best Discount</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {(selectedSizes.length > 0 || selectedColors.length > 0 || priceRange < 10000) && (
          <div className="flex flex-wrap items-center gap-2.5 mb-7 md:mb-8 px-1 py-1">
            <span className="text-xs font-dmsans text-dark/60 self-center mr-2">Active Filters:</span>
            {priceRange < 10000 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full text-xs font-dmsans">
                Up to ₹{priceRange}
                <button onClick={() => setPriceRange(10000)}><iconify-icon icon="lucide:x" class="text-xs"></iconify-icon></button>
              </span>
            )}
            {selectedSizes.map(sz => (
              <span key={sz} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full text-xs font-dmsans">
                Size: {sz}
                <button onClick={() => toggleSize(sz)}><iconify-icon icon="lucide:x" class="text-xs"></iconify-icon></button>
              </span>
            ))}
            {selectedColors.map(col => (
              <span key={col} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full text-xs font-dmsans">
                Color: <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col }} />
                <button onClick={() => toggleColor(col)}><iconify-icon icon="lucide:x" class="text-xs"></iconify-icon></button>
              </span>
            ))}
            <button
              onClick={clearAllFilters}
              className="text-xs font-dmsans underline text-burgundy ml-2 hover:opacity-70"
            >
              Clear All
            </button>
          </div>
        )}

        <div className="flex items-start gap-6 lg:gap-9">
          <aside className="hidden md:block w-72 lg:w-80 flex-none sticky" style={{ top: 'calc(var(--header-offset) + 12px)' }}>
            <div className="p-1 lg:p-2">
              <div className="flex items-center justify-between mb-6 pb-3">
                <h3 className="font-playfair text-[30px] text-dark leading-none">Filters</h3>
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-dmsans tracking-[0.12em] uppercase text-burgundy hover:opacity-75"
                >
                  Reset
                </button>
              </div>

              <div className="mb-9">
                <h3 className="font-playfair text-xl font-semibold mb-4 text-dark">Price</h3>
                <input
                  type="range" min="0" max="10000" step="500"
                  value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-cta cursor-pointer"
                />
                <div className="flex justify-between text-xs font-dmsans text-dark/60 mt-2">
                  <span>₹0</span>
                  <span>₹{priceRange}</span>
                </div>
              </div>

              <div className="mb-9">
                <h3 className="font-playfair text-xl font-semibold mb-4 text-dark">Size</h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {sizes.map(sz => (
                    <button
                      key={sz}
                      onClick={() => toggleSize(sz)}
                    className={`h-10 rounded-md flex items-center justify-center text-xs font-dmsans font-medium transition-colors ${
                      selectedSizes.includes(sz) ? 'bg-cta text-white' : 'bg-white/60 text-dark hover:bg-white'
                    }`}
                  >
                    {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-playfair text-xl font-semibold mb-4 text-dark">Color</h3>
                <div className="flex flex-wrap gap-3.5">
                  {colors.map(col => (
                    <button
                      key={col}
                      onClick={() => toggleColor(col)}
                      className={`w-9 h-9 rounded-full ring-2 ring-offset-2 ring-offset-white transition-all ${
                        selectedColors.includes(col) ? 'ring-cta scale-105' : 'ring-transparent hover:ring-rose'
                      }`}
                      style={{ backgroundColor: col }}
                      aria-label={`Color ${col}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {sortedProducts.length === 0 ? (
              <div className="p-12 text-center">
                <h3 className="font-playfair text-3xl text-dark mb-3">No Products Found</h3>
                <p className="text-sm font-dmsans text-dark/60 mb-6">Try changing filters to discover more styles.</p>
                <button
                  onClick={clearAllFilters}
                  className="px-8 py-3 bg-rose/85 text-dark font-dmsans text-sm font-semibold tracking-[0.16em] uppercase rounded-md hover:bg-cta hover:text-white transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-9 md:gap-x-6 md:gap-y-11">
                {sortedProducts.map(p => (
                  <ProductCard key={p.id} product={p} variant="new-in" />
                ))}
              </div>
            )}

            <div className="mt-14 md:mt-16 text-center">
              <button className="inline-flex items-center gap-2.5 px-9 py-3.5 bg-rose/85 text-dark font-dmsans text-sm font-semibold tracking-[0.14em] uppercase hover:bg-cta hover:text-white transition-colors rounded-md">
                Explore More
                <iconify-icon icon="lucide:arrow-right" class="text-base"></iconify-icon>
              </button>
            </div>
          </div>
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-cream p-6 shadow-xl overflow-y-auto">
            <div className="flex items-center justify-between mb-7 pb-4">
              <h2 className="font-playfair text-xl font-semibold">Filter & Sort</h2>
              <button onClick={() => setMobileFiltersOpen(false)}><iconify-icon icon="lucide:x" class="text-2xl"></iconify-icon></button>
            </div>

            <div className="mb-8">
              <h3 className="font-dmsans font-semibold mb-3 text-dark">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-md bg-white px-3 py-2 text-sm font-dmsans"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Best Discount</option>
              </select>
            </div>

            <div className="mb-8">
              <h3 className="font-dmsans font-semibold mb-4 text-dark">Price Range</h3>
              <input
                type="range" min="0" max="10000" step="500"
                value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-cta cursor-pointer"
              />
              <div className="flex justify-between text-xs font-dmsans text-dark/60 mt-2">
                <span>₹0</span>
                <span>₹{priceRange}</span>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-dmsans font-semibold mb-4 text-dark">Select Size</h3>
              <div className="grid grid-cols-3 gap-2.5">
                {sizes.map(sz => (
                  <button
                    key={sz}
                    onClick={() => toggleSize(sz)}
                    className={`h-10 rounded-md flex items-center justify-center text-xs font-dmsans font-medium transition-colors ${
                      selectedSizes.includes(sz) ? 'bg-cta text-white' : 'bg-white text-dark'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-dmsans font-semibold mb-4 text-dark">Select Color</h3>
              <div className="flex flex-wrap gap-3.5">
                {colors.map(col => (
                  <button
                    key={col}
                    onClick={() => toggleColor(col)}
                    className={`w-9 h-9 rounded-full ring-2 ring-offset-2 ring-offset-cream transition-all ${
                      selectedColors.includes(col) ? 'ring-cta scale-105' : 'ring-transparent'
                    }`}
                    style={{ backgroundColor: col }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-3 bg-white text-dark font-dmsans font-semibold text-sm rounded-sm"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-3 bg-cta hover:bg-burgundy text-white font-dmsans font-semibold text-sm rounded-sm transition-colors"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
