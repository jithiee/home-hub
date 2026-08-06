import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaBuilding, FaCity, FaHandshake, FaHome, FaSearch, FaUsers } from 'react-icons/fa';
import { fetchProperties } from '../redux/propertySlice';
import { fetchWishlist } from '../redux/wishlistSlice';
import PropertyCard from '../components/PropertyCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useAuth } from '../hhh/useAuth';

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading } = useSelector((state) => state.properties);
  const { user } = useAuth();

  useEffect(() => {
    dispatch(fetchProperties());
    dispatch(fetchWishlist(user?.id));
  }, [dispatch, user?.id]);

  const featured = items.filter((item) => item.featured).slice(0, 4);

  const search = (event) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('search');
    navigate(`/properties?search=${encodeURIComponent(value)}`);
  };

  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden bg-slate-900">
        <img className="absolute inset-0 h-full w-full object-cover opacity-55" src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=80" alt="Modern home" />
        <div className="container-pad relative flex min-h-[620px] items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-white">
            <h1 className="text-5xl font-black leading-tight md:text-7xl">HomeHubddddd</h1>
            <p className="mt-5 max-w-2xl text-lg text-white/90 md:text-xl">Discover verified homes, villas, offices, and commercial spaces with seamless booking and smart comparisons.</p>
            <form onSubmit={search} className="mt-8 flex flex-col gap-3 rounded-lg bg-white p-3 shadow-soft sm:flex-row">
              <input className="input border-0 text-slate-900 focus:ring-brand-100" name="search" placeholder="Search by property, city, or location" />
              <button className="btn btn-primary sm:w-44"><FaSearch /> Search</button>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="container-pad py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-bold text-brand-600">Featured Properties</p>
            <h2 className="text-3xl font-black">Handpicked homes for this week</h2>
          </div>
          <Link className="btn btn-muted" to="/properties">View All</Link>
        </div>
        {loading ? <LoadingSkeleton count={3} /> : <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">{featured.map((property) => <PropertyCard key={property.id} property={property} />)}</div>}
      </section>

      <section className="bg-white py-14 dark:bg-slate-900">
        <div className="container-pad grid gap-6 md:grid-cols-3">
          {['Mumbai', 'Bengaluru', 'Delhi', 'Goa', 'Pune', 'Hyderabad'].map((city) => (
            <Link to={`/properties?search=${city}`} key={city} className="group relative h-44 overflow-hidden rounded-lg">
              <img className="h-full w-full object-cover transition group-hover:scale-105" src={`https://source.unsplash.com/800x500/?${city},city,india`} alt={city} />
              <div className="absolute inset-0 bg-slate-950/35" />
              <span className="absolute bottom-4 left-4 text-2xl font-black text-white">{city}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-pad grid gap-8 py-14 lg:grid-cols-2">
        <div>
          <p className="font-bold text-brand-600">Popular Categories</p>
          <h2 className="text-3xl font-black">Search the way you live and work</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ['Apartments', FaBuilding],
              ['Villas', FaHome],
              ['Commercial', FaHandshake],
              ['Top Cities', FaCity],
            ].map(([label, Icon]) => (
              <Link className="card flex items-center gap-4 p-5 hover:shadow-soft" to={`/properties?search=${label}`} key={label}>
                <span className="rounded-lg bg-brand-50 p-3 text-brand-600 dark:bg-brand-900/30"><Icon /></span>
                <strong>{label}</strong>
              </Link>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <p className="text-sm font-bold text-brand-600">Testimonials</p>
          <blockquote className="mt-4 text-2xl font-black leading-snug">“HomeHub made our apartment shortlist genuinely painless. The visit booking and saved homes worked exactly how we needed.”</blockquote>
          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">Meera Nair, Bengaluru</p>
        </div>
      </section>

      <section className="bg-slate-950 py-14 text-white">
        <div className="container-pad grid gap-6 md:grid-cols-4">
          {[['12K+', 'Happy Customers', FaUsers], ['850+', 'Verified Listings', FaHome], ['38', 'Cities', FaCity], ['4.8', 'Average Rating', FaHandshake]].map(([value, label, Icon]) => (
            <div className="rounded-lg border border-white/10 p-6" key={label}>
              <Icon className="text-2xl text-brand-500" />
              <p className="mt-4 text-3xl font-black">{value}</p>
              <p className="text-sm text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-pad py-14">
        <div className="rounded-lg bg-brand-600 p-8 text-white md:p-12">
          <h2 className="text-3xl font-black">Get fresh property picks every Friday</h2>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={(event) => { event.preventDefault(); }}>
            <input className="input border-0 text-slate-900" placeholder="Email address" type="email" required />
            <button className="btn bg-slate-950 text-white hover:bg-slate-800">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
