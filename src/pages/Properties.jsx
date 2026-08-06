import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProperties } from '../redux/propertySlice';
import { fetchWishlist } from '../redux/wishlistSlice';
import CompareBar from '../components/CompareBar';
import EmptyState from '../components/EmptyState';
import LoadingSkeleton from '../components/LoadingSkeleton';
import PropertyCard from '../components/PropertyCard';
import SearchFilters from '../components/SearchFilters';
import { useAuth } from '../hhh/useAuth';
import { useDebounce } from '../hhh/useDebounce';

const initialFilters = { search: '', type: '', listingType: '', bedrooms: '', bathrooms: '', minPrice: '', maxPrice: '', area: '' };

export default function Properties() {
  const [params] = useSearchParams();
  const [filters, setFilters] = useState({ ...initialFilters, search: params.get('search') || '' });
  const [sort, setSort] = useState('newest');
  const [visible, setVisible] = useState(6);
  const [compare, setCompare] = useState([]);
  const debouncedSearch = useDebounce(filters.search);
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.properties);
  const { user } = useAuth();

  useEffect(() => {
    dispatch(fetchProperties());
    dispatch(fetchWishlist(user?.id));
  }, [dispatch, user?.id]);

  const filtered = useMemo(() => {
    const search = debouncedSearch.toLowerCase();
    return [...items]
      .filter((item) => [item.title, item.city, item.location].join(' ').toLowerCase().includes(search))
      .filter((item) => !filters.type || item.type === filters.type)
      .filter((item) => !filters.listingType || item.listingType === filters.listingType)
      .filter((item) => !filters.bedrooms || item.bedrooms >= Number(filters.bedrooms))
      .filter((item) => !filters.bathrooms || item.bathrooms >= Number(filters.bathrooms))
      .filter((item) => !filters.minPrice || item.price >= Number(filters.minPrice))
      .filter((item) => !filters.maxPrice || item.price <= Number(filters.maxPrice))
      .filter((item) => !filters.area || item.area >= Number(filters.area))
      .sort((a, b) => {
        if (sort === 'priceAsc') return a.price - b.price;
        if (sort === 'priceDesc') return b.price - a.price;
        if (sort === 'rating') return b.rating - a.rating;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }, [items, debouncedSearch, filters, sort]);

  const visibleItems = filtered.slice(0, visible);
  const toggleCompare = (property) => setCompare((current) => (current.some((item) => item.id === property.id) ? current.filter((item) => item.id !== property.id) : [...current.slice(-1), property]));

  return (
    <section className="container-pad py-8">
      <div className="mb-8">
        <p className="font-bold text-brand-600">Properties</p>
        <h1 className="text-4xl font-black">Find your next space</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <SearchFilters filters={filters} setFilters={setFilters} sort={sort} setSort={setSort} />
        <div>
          {loading && <LoadingSkeleton />}
          {!loading && !visibleItems.length && <EmptyState title="No properties found" />}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleItems.map((property) => <PropertyCard key={property.id} property={property} onCompare={toggleCompare} compared={compare.some((item) => item.id === property.id)} />)}
          </div>
          {visible < filtered.length && (
            <div className="mt-8 text-center">
              <button className="btn btn-primary" onClick={() => setVisible((count) => count + 3)}>Load More</button>
            </div>
          )}
        </div>
      </div>
      <CompareBar items={compare} onClear={() => setCompare([])} />
    </section>
  );
}
