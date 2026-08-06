import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { FaHeart, FaMapMarkerAlt, FaPhone, FaStar } from 'react-icons/fa';
import BookingForm from '../components/BookingForm';
import ImageGallery from '../components/ImageGallery';
import MortgageCalculator from '../components/MortgageCalculator';
import PropertyCard from '../components/PropertyCard';
import ReviewSection from '../components/ReviewSection';
import EmptyState from '../components/EmptyState';
import { fetchProperties } from '../redux/propertySlice';
import { fetchReviews } from '../redux/reviewSlice';
import { fetchAgents } from '../redux/userSlice';
import { fetchWishlist, toggleWishlist } from '../redux/wishlistSlice';
import { formatPrice } from '../utils/format';
import { useAuth } from '../hhh/useAuth';

export default function PropertyDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.properties);
  const reviews = useSelector((state) => state.reviews.items.filter((review) => review.propertyId === id));
  const agents = useSelector((state) => state.users.agents);
  const wishlist = useSelector((state) => state.wishlist.items);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    dispatch(fetchProperties());
    dispatch(fetchReviews());
    dispatch(fetchAgents());
    dispatch(fetchWishlist(user?.id));
  }, [dispatch, user?.id]);

  const property = items.find((item) => item.id === id);
  const agent = agents.find((item) => item.id === property?.agentId);
  const wishlistItem = wishlist.find((item) => item.propertyId === id && item.userId === user?.id);
  const similar = useMemo(() => items.filter((item) => item.id !== id && (item.type === property?.type || item.city === property?.city)).slice(0, 3), [items, property, id]);

  if (!property) return <section className="container-pad py-12"><EmptyState title="Property not found" /></section>;

  const wishlistToggle = () => {
    if (!isAuthenticated) return toast.error('Please login first');
    dispatch(toggleWishlist({ userId: user.id, propertyId: property.id, existingId: wishlistItem?.id }));
  };

  const viewed = JSON.parse(localStorage.getItem('homehub_recent') || '[]').filter((item) => item.id !== property.id);
  localStorage.setItem('homehub_recent', JSON.stringify([{ id: property.id, title: property.title, image: property.images[0] }, ...viewed].slice(0, 5)));

  return (
    <section className="container-pad py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="flex items-center gap-2 font-bold text-brand-600"><FaMapMarkerAlt /> {property.location}, {property.city}</p>
          <h1 className="mt-2 text-4xl font-black">{property.title}</h1>
          <p className="mt-2 text-2xl font-black text-brand-700 dark:text-brand-100">{formatPrice(property.price, property.listingType)}</p>
        </div>
        <button className="btn btn-primary" onClick={wishlistToggle}><FaHeart /> {wishlistItem ? 'Remove Wishlist' : 'Add Wishlist'}</button>
      </div>
      <ImageGallery images={property.images} title={property.title} />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-8">
          <section className="card p-6">
            <h2 className="text-2xl font-black">Description</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{property.description}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              {['bedrooms', 'bathrooms', 'area', 'type'].map((key) => <div className="rounded-lg bg-slate-100 p-4 dark:bg-slate-800" key={key}><p className="text-xs uppercase text-slate-500">{key}</p><strong>{property[key]}{key === 'area' ? ' ft²' : ''}</strong></div>)}
            </div>
          </section>
          <section className="card p-6">
            <h2 className="text-2xl font-black">Amenities & Specifications</h2>
            <div className="mt-4 flex flex-wrap gap-2">{property.amenities.map((item) => <span className="rounded-lg bg-brand-50 px-3 py-2 text-sm font-bold text-brand-700 dark:bg-brand-900/30 dark:text-brand-100" key={item}>{item}</span>)}</div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">{Object.entries(property.specifications).map(([key, value]) => <div className="rounded-lg bg-slate-100 p-4 dark:bg-slate-800" key={key}><p className="text-xs uppercase text-slate-500">{key}</p><strong>{value}</strong></div>)}</div>
          </section>
          <section className="card p-6">
            <h2 className="text-2xl font-black">Nearby Places</h2>
            <div className="mt-4 grid gap-2">{property.nearby.map((place) => <p key={place} className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800">{place}</p>)}</div>
          </section>
          <div className="card flex h-72 items-center justify-center bg-slate-200 text-slate-500 dark:bg-slate-800">Google Map Placeholder</div>
          <ReviewSection propertyId={property.id} reviews={reviews} />
          <section>
            <h2 className="mb-4 text-2xl font-black">Similar Properties</h2>
            <div className="grid gap-6 md:grid-cols-3">{similar.map((item) => <PropertyCard key={item.id} property={item} />)}</div>
          </section>
        </div>
        <aside className="grid h-fit gap-5">
          {agent && (
            <div className="card p-5">
              <h2 className="text-xl font-black">Agent Details</h2>
              <div className="mt-4 flex items-center gap-3">
                <img className="h-16 w-16 rounded-full object-cover" src={agent.image} alt={agent.name} />
                <div><strong>{agent.name}</strong><p className="flex items-center gap-1 text-sm text-amber-500"><FaStar /> {agent.rating}</p></div>
              </div>
              <a className="btn btn-muted mt-4 w-full" href={`tel:${agent.phone}`}><FaPhone /> Contact Agent</a>
            </div>
          )}
          {isAuthenticated ? <BookingForm propertyId={property.id} /> : <Link className="btn btn-primary" to="/login">Login to Book Visit</Link>}
          {property.listingType === 'Sale' && <MortgageCalculator price={property.price} />}
        </aside>
      </div>
    </section>
  );
}
