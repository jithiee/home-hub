export default function About() {
  return (
    <section className="container-pad py-12">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-bold text-brand-600">About HomeHub</p>
          <h1 className="mt-2 text-4xl font-black">Verified real estate for faster, calmer decisions</h1>
          <p className="mt-4 text-slate-500 dark:text-slate-400">HomeHub brings listings, agent context, visit bookings, reviews, wishlists, and admin operations into one polished property portal. It is built for customers who need clarity and teams who need clean workflows.</p>
        </div>
        <img className="rounded-lg object-cover shadow-soft" src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80" alt="Home interior" />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {['Verified inventory', 'Smart search and filters', 'Transparent visit management'].map((item) => <div className="card p-6" key={item}><h2 className="text-xl font-black">{item}</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Designed with reusable React components, Redux Toolkit state, and JSON Server-backed workflows.</p></div>)}
      </div>
    </section>
  );
}
