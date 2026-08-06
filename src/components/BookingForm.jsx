import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { createBooking } from '../redux/bookingSlice';
import { today } from '../utils/format';
import { useAuth } from '../hhh/useAuth';

export default function BookingForm({ propertyId }) {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      email: user?.email || '',
      date: '',
      time: '',
      message: '',
    },
  });

  const onSubmit = async (values) => {
    await dispatch(createBooking({ ...values, userId: user.id, propertyId })).unwrap();
    toast.success('Visit booked successfully');
    reset({ ...values, date: '', time: '', message: '' });
  };

  return (
    <form className="card grid gap-4 p-5" onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-black">Book a Visit</h2>
      <input className="input" placeholder="Customer Name" {...register('name', { required: 'Name is required' })} />
      {errors.name && <p className="text-sm text-rose-500">{errors.name.message}</p>}
      <input className="input" placeholder="Phone" {...register('phone', { required: 'Phone is required', minLength: { value: 10, message: 'Enter a valid phone number' } })} />
      {errors.phone && <p className="text-sm text-rose-500">{errors.phone.message}</p>}
      <input className="input" placeholder="Email" {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' } })} />
      {errors.email && <p className="text-sm text-rose-500">{errors.email.message}</p>}
      <div className="grid grid-cols-2 gap-3">
        <input className="input" type="date" min={today()} {...register('date', { required: 'Date is required' })} />
        <input className="input" type="time" {...register('time', { required: 'Time is required' })} />
      </div>
      {(errors.date || errors.time) && <p className="text-sm text-rose-500">Date and time are required</p>}
      <textarea className="input min-h-28" placeholder="Message" {...register('message', { required: 'Message is required' })} />
      {errors.message && <p className="text-sm text-rose-500">{errors.message.message}</p>}
      <button className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Booking...' : 'Save Booking'}
      </button>
    </form>
  );
}
