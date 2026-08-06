import { FaSearch } from 'react-icons/fa';

export default function EmptyState({ title = 'Nothing here yet', message = 'Try adjusting your filters or check back later.' }) {
  return (
    <div className="card flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 rounded-full bg-brand-50 p-4 text-brand-600 dark:bg-brand-900/30">
        <FaSearch />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{message}</p>
    </div>
  );
}
