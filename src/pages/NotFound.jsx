import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container-pad grid min-h-[calc(100vh-4rem)] place-items-center py-12 text-center">
      <div>
        <p className="text-8xl font-black text-brand-600">404</p>
        <h1 className="mt-4 text-3xl font-black">Page not found</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">The page you are looking for is unavailable.</p>
        <Link className="btn btn-primary mt-6" to="/">Back Home</Link>
      </div>
    </section>
  );
}
