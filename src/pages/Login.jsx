import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { loginUser } from '../redux/authSlice';
import { useAuth } from '../hhh/useAuth';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    if (isAuthenticated) navigate(location.state?.from?.pathname || '/', { replace: true });
  }, [isAuthenticated, navigate, location.state]);

  const onSubmit = async (values) => {
    try {
      await dispatch(loginUser(values)).unwrap();
      toast.success('Welcome back');
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <section className="container-pad grid min-h-[calc(100vh-4rem)] place-items-center py-12">
      <form className="card w-full max-w-md p-6" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-3xl font-black">Login</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Try customer@homehub.com / password123 or admin@homehub.com / admin123.</p>
        <div className="mt-6 grid gap-4">
          <input className="input" placeholder="Email" {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' } })} />
          {errors.email && <p className="text-sm text-rose-500">{errors.email.message}</p>}
          <input className="input" type="password" placeholder="Password" {...register('password', { required: 'Password is required' })} />
          {errors.password && <p className="text-sm text-rose-500">{errors.password.message}</p>}
          <Link className="text-sm font-bold text-brand-600" to="/forgot-password">Forgot Password?</Link>
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
          <p className="text-center text-sm text-slate-500">New here? <Link className="font-bold text-brand-600" to="/register">Create account</Link></p>
        </div>
      </form>
    </section>
  );
}
