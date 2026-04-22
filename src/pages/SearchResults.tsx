import { Link, useSearchParams } from 'react-router-dom';
import { dummyProducts } from '../data/dummyData';
import ProductCard from '../components/product/ProductCard';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') ?? '').trim();
  const normalizedQuery = query.toLowerCase();

  const results = query
    ? dummyProducts.filter(product => {
        const name = product.name.toLowerCase();
        const category = product.category.toLowerCase();
        return name.includes(normalizedQuery) || category.includes(normalizedQuery);
      })
    : [];

  return (
    <main className="min-h-screen bg-cream pt-8 pb-20">
      <div className="page-container">
        <div className="mb-8 md:mb-10">
          <h1 className="font-playfair text-3xl md:text-5xl text-dark leading-[0.95]">
            Search Results
          </h1>
          {query ? (
            <p className="mt-3 font-dmsans text-dark/65">
              {results.length} result{results.length === 1 ? '' : 's'} for "{query}"
            </p>
          ) : (
            <p className="mt-3 font-dmsans text-dark/65">
              Enter a product name or category from the search icon in navbar.
            </p>
          )}
        </div>

        {!query ? (
          <div className="pt-6">
            <Link
              to="/shop/all"
              className="inline-flex items-center gap-2 px-8 py-3 bg-rose/85 text-dark font-dmsans text-sm tracking-[0.12em] uppercase hover:bg-cta hover:text-white transition-colors rounded-md"
            >
              Discover Collection
              <iconify-icon icon="lucide:arrow-right" class="text-base"></iconify-icon>
            </Link>
          </div>
        ) : results.length === 0 ? (
          <div className="pt-6">
            <p className="font-dmsans text-dark/70 mb-5">No products matched your search.</p>
            <Link
              to="/shop/all"
              className="inline-flex items-center gap-2 px-8 py-3 bg-rose/85 text-dark font-dmsans text-sm tracking-[0.12em] uppercase hover:bg-cta hover:text-white transition-colors rounded-md"
            >
              Explore All Products
              <iconify-icon icon="lucide:arrow-right" class="text-base"></iconify-icon>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-9 md:gap-x-6 md:gap-y-11">
            {results.map(product => (
              <ProductCard key={product.id} product={product} variant="new-in" />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
