import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { fetchBookings } from '../redux/bookingSlice';
import { fetchProperties } from '../redux/propertySlice';
import { fetchWishlist } from '../redux/wishlistSlice';
import { updateProfile } from '../redux/authSlice';
import { initials } from '../utils/format';
import { useAuth } from '../hhh/useAuth';

export default function Profile() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const bookings = useSelector((state) => state.bookings.items.filter((item) => item.userId === user.id));
  const wishlist = useSelector((state) => state.wishlist.items.filter((item) => item.userId === user.id));
  const properties = useSelector((state) => state.properties.items);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ values: user });

  useEffect(() => {
    dispatch(fetchBookings());
    dispatch(fetchProperties());
    dispatch(fetchWishlist(user.id));
  }, [dispatch, user.id]);

  const onSubmit = async (values) => {
    await dispatch(updateProfile({ id: user.id, values })).unwrap();
    toast.success('Profile updated');
  };

  return (
    <section className="container-pad grid gap-6 py-8 lg:grid-cols-[340px_1fr]">
      <aside className="card h-fit p-6 text-center">
        {user.avatar ? <img className="mx-auto h-24 w-24 rounded-full object-cover" src={user.avatar} alt={user.name} /> : <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-600 text-3xl font-black text-white">{initials(user.name)}</div>}
        <h1 className="mt-4 text-2xl font-black">{user.name}</h1>
        <p className="text-sm capitalize text-slate-500">{user.role}</p>
      </aside>
      <div className="grid gap-6">
        <form className="card grid gap-4 p-6" onSubmit={handleSubmit(onSubmit)}>
          <h2 className="text-2xl font-black">Edit Profile</h2>
          <input className="input" {...register('name', { required: 'Name is required' })} />
          {errors.name && <p className="text-sm text-rose-500">{errors.name.message}</p>}
          <input className="input" {...register('email', { required: 'Email is required' })} />
          <input className="input" {...register('phone', { required: 'Phone is required' })} />
          <input className="input" placeholder="City" {...register('city')} />
          <input className="input" placeholder="Avatar URL" {...register('avatar')} />
          <button className="btn btn-primary w-fit" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save Profile'}</button>
        </form>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-xl font-black">Booking History</h2>
            <div className="mt-4 grid gap-3">{bookings.map((booking) => <p key={booking.id} className="rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-800">{properties.find((p) => p.id === booking.propertyId)?.title || 'Property'} · {booking.status}</p>)}</div>
          </div>
          <div className="card p-6">
            <h2 className="text-xl font-black">Wishlist</h2>
            <div className="mt-4 grid gap-3">{wishlist.map((item) => <p key={item.id} className="rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-800">{properties.find((p) => p.id === item.propertyId)?.title}</p>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
