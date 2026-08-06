import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EmptyState from '../components/EmptyState';
import { fetchBookings } from '../redux/bookingSlice';
import { fetchProperties } from '../redux/propertySlice';
import { useAuth } from '../hhh/useAuth';

export default function MyBookings() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const properties = useSelector((state) => state.properties.items);
  const bookings = useSelector((state) => state.bookings.items.filter((item) => item.userId === user.id));

  useEffect(() => {
    dispatch(fetchBookings());
    dispatch(fetchProperties());
  }, [dispatch]);

  return (
    <section className="container-pad py-8">
      <h1 className="mb-6 text-4xl font-black">My Bookings</h1>
      {!bookings.length ? <EmptyState title="No bookings yet" /> : (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="card grid gap-3 p-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="font-black">{properties.find((item) => item.id === booking.propertyId)?.title || 'Property Visit'}</h2>
                <p className="text-sm text-slate-500">{booking.date} at {booking.time} · {booking.message}</p>
              </div>
              <span className={`rounded-lg px-3 py-1 text-sm font-bold capitalize ${booking.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : booking.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>{booking.status}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
