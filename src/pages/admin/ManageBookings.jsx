import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { deleteBooking, fetchBookings, updateBookingStatus } from '../../redux/bookingSlice';
import { fetchProperties } from '../../redux/propertySlice';

export default function ManageBookings() {
  const dispatch = useDispatch();
  const bookings = useSelector((state) => state.bookings.items);
  const properties = useSelector((state) => state.properties.items);

  useEffect(() => {
    dispatch(fetchBookings());
    dispatch(fetchProperties());
  }, [dispatch]);

  const setStatus = async (id, status) => {
    await dispatch(updateBookingStatus({ id, status })).unwrap();
    toast.success(`Booking ${status}`);
  };
  const remove = async (id) => {
    await dispatch(deleteBooking(id)).unwrap();
    toast.success('Booking deleted');
  };

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-slate-200 p-5 dark:border-slate-800"><h1 className="text-2xl font-black">Manage Bookings</h1></div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800"><tr><th className="p-4">Customer</th><th>Property</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {bookings.map((booking) => (
              <tr className="border-t border-slate-100 dark:border-slate-800" key={booking.id}>
                <td className="p-4 font-semibold">{booking.name}</td>
                <td>{properties.find((item) => item.id === booking.propertyId)?.title}</td>
                <td>{booking.date} {booking.time}</td>
                <td className="capitalize">{booking.status}</td>
                <td className="flex gap-2 py-3">
                  <button className="btn btn-muted" onClick={() => setStatus(booking.id, 'approved')}>Approve</button>
                  <button className="btn btn-muted" onClick={() => setStatus(booking.id, 'rejected')}>Reject</button>
                  <button className="btn bg-rose-600 text-white" onClick={() => remove(booking.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
