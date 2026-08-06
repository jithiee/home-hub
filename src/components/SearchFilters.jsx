import { FaSlidersH } from 'react-icons/fa';

const types = ['', 'Apartment', 'Villa', 'House', 'Office', 'Commercial'];
const listingTypes = ['', 'Rent', 'Sale'];

export default function SearchFilters({ filters, setFilters, sort, setSort }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <aside className="card h-fit p-5">
      <div className="mb-4 flex items-center gap-2 text-lg font-black">
        <FaSlidersH className="text-brand-600" /> Filters
      </div>
      <div className="grid gap-4">
        <input className="input" placeholder="Search name, city, location" value={filters.search} onChange={(event) => update('search', event.target.value)} />
        <select className="input" value={filters.type} onChange={(event) => update('type', event.target.value)}>
          {types.map((type) => <option key={type} value={type}>{type || 'Any Property Type'}</option>)}
        </select>
        <select className="input" value={filters.listingType} onChange={(event) => update('listingType', event.target.value)}>
          {listingTypes.map((type) => <option key={type} value={type}>{type || 'Rent or Sale'}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-3">
          <input className="input" type="number" placeholder="Beds" value={filters.bedrooms} onChange={(event) => update('bedrooms', event.target.value)} />
          <input className="input" type="number" placeholder="Baths" value={filters.bathrooms} onChange={(event) => update('bathrooms', event.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input className="input" type="number" placeholder="Min price" value={filters.minPrice} onChange={(event) => update('minPrice', event.target.value)} />
          <input className="input" type="number" placeholder="Max price" value={filters.maxPrice} onChange={(event) => update('maxPrice', event.target.value)} />
        </div>
        <input className="input" type="number" placeholder="Minimum area" value={filters.area} onChange={(event) => update('area', event.target.value)} />
        <select className="input" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="newest">Newest</option>
          <option value="priceAsc">Price Low to High</option>
          <option value="priceDesc">Price High to Low</option>
          <option value="rating">Highest Rating</option>
        </select>
        <button className="btn btn-muted" onClick={() => setFilters({ search: '', type: '', listingType: '', bedrooms: '', bathrooms: '', minPrice: '', maxPrice: '', area: '' })}>
          Clear Filters
        </button>
      </div>
    </aside>
  );
}
