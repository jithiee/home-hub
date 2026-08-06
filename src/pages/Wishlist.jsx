import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EmptyState from '../components/EmptyState';
import PropertyCard from '../components/PropertyCard';
import { fetchProperties } from '../redux/propertySlice';
import { fetchWishlist } from '../redux/wishlistSlice';
import { useAuth } from '../hhh/useAuth';

export default function Wishlist() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const properties = useSelector((state) => state.properties.items);
  const wishlist = useSelector((state) => state.wishlist.items);

  useEffect(() => {
    dispatch(fetchProperties());
    dispatch(fetchWishlist(user?.id));
  }, [dispatch, user?.id]);

  const saved = properties.filter((property) => wishlist.some((item) => item.propertyId === property.id));

  return (
    <section className="container-pad py-8">
      <h1 className="mb-6 text-4xl font-black">Wishlist</h1>
      {!saved.length ? <EmptyState title="No saved properties" /> : <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{saved.map((property) => <PropertyCard key={property.id} property={property} />)}</div>}
    </section>
  );
}
