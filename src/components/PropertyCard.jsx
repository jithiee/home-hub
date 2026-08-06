import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { FaBath, FaBed, FaHeart, FaMapMarkerAlt, FaRegHeart, FaRulerCombined, FaStar } from 'react-icons/fa';
import { toggleWishlist } from '../redux/wishlistSlice';
import { formatPrice } from '../utils/format';
import { useAuth } from '../hhh/useAuth';

export default function PropertyCard({ property, onCompare, compared = false }) {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useAuth();
  const wishlistItem = useSelector((state) => state.wishlist.items.find((item) => item.propertyId === property.id && item.userId === user?.id));

  const handleFavorite = () => {
    if (!isAuthenticated) {
      toast.error('Please login to manage wishlist');
      return;
    }
    dispatch(toggleWishlist({ userId: user.id, propertyId: property.id, existingId: wishlistItem?.id }));
  };

  return (
    <article className="card group overflow-hidden hover:-translate-y-1 hover:shadow-soft">
      <div className="relative h-56 overflow-hidden">
        <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={property.images?.[0]} alt={property.title} loading="lazy" />
        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800">{property.listingType}</div>
        <button className="absolute right-3 top-3 rounded-full bg-white/95 p-3 text-rose-500 shadow" onClick={handleFavorite} title="Favorite">
          {wishlistItem ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="line-clamp-1 text-lg font-black">{property.title}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
              <FaMapMarkerAlt className="text-brand-600" /> {property.location}, {property.city}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-sm font-bold text-amber-600">
            <FaStar /> {property.rating}
          </div>
        </div>
        <p className="mt-4 text-2xl font-black text-brand-700 dark:text-brand-100">{formatPrice(property.price, property.listingType)}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-2"><FaBed /> {property.bedrooms}</span>
          <span className="flex items-center gap-2"><FaBath /> {property.bathrooms}</span>
          <span className="flex items-center gap-2"><FaRulerCombined /> {property.area} ft²</span>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold dark:bg-slate-800">{property.type}</span>
          {onCompare && (
            <button className={`rounded-lg px-3 py-1 text-xs font-bold ${compared ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`} onClick={() => onCompare(property)}>
              Compare
            </button>
          )}
        </div>
        <Link className="btn btn-primary mt-5 w-full" to={`/properties/${property.id}`}>
          View Details
        </Link>
      </div>
    </article>
  );
}
