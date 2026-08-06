import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { registerUser } from '../redux/authSlice';
import { useAuth } from '../hhh/useAuth';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    if (isAuthenticated) navigate('/', { replace: true });
  }, [isAuthenticated, navigate]);

  const onSubmit = async (values) => {
    try {
      await dispatch(registerUser(values)).unwrap();
      toast.success('Account created');
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <section className="container-pad grid min-h-[calc(100vh-4rem)] place-items-center py-12">
      <form className="card w-full max-w-md p-6" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-3xl font-black">Create Account</h1>
        <div className="mt-6 grid gap-4">
          <input className="input" placeholder="Full Name" {...register('name', { required: 'Name is required' })} />
          {errors.name && <p className="text-sm text-rose-500">{errors.name.message}</p>}
          <input className="input" placeholder="Email" {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' } })} />
          {errors.email && <p className="text-sm text-rose-500">{errors.email.message}</p>}
          <input className="input" placeholder="Phone" {...register('phone', { required: 'Phone is required', minLength: { value: 10, message: 'Enter a valid phone number' } })} />
          {errors.phone && <p className="text-sm text-rose-500">{errors.phone.message}</p>}
          <input className="input" type="password" placeholder="Password" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })} />
          {errors.password && <p className="text-sm text-rose-500">{errors.password.message}</p>}
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
          <p className="text-center text-sm text-slate-500">Already registered? <Link className="font-bold text-brand-600" to="/login">Login</Link></p>
        </div>
      </form>
    </section>
  );
}
