import { NavLink, Outlet } from 'react-router-dom';
import { adminLinks } from '../data/navLinks';

export default function AdminLayout() {
  return (
    <section className="container-pad grid gap-6 py-8 lg:grid-cols-[240px_1fr]">
      <aside className="card h-fit p-4">
        <h2 className="mb-4 text-lg font-black">Admin Panel</h2>
        <nav className="grid gap-2">
          {adminLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/admin'}
              className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-semibold ${isActive ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <Outlet />
    </section>
  );
}
