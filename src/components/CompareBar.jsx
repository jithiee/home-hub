import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format';

export default function CompareBar({ items, onClear }) {
  if (items.length < 2) return null;
  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-lg border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="grid gap-2 text-sm md:grid-cols-2">
          {items.slice(0, 2).map((item) => (
            <Link to={`/properties/${item.id}`} key={item.id} className="font-bold">
              {item.title} <span className="text-brand-600">{formatPrice(item.price, item.listingType)}</span>
            </Link>
          ))}
        </div>
        <button className="btn btn-muted" onClick={onClear}>Clear Compare</button>
      </div>
    </div>
  );
}
