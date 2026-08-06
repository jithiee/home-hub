import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const onSubmit = async () => toast.success('Password reset instructions sent');
  return (
    <section className="container-pad grid min-h-[calc(100vh-4rem)] place-items-center py-12">
      <form className="card w-full max-w-md p-6" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-3xl font-black">Forgot Password</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Frontend-only reset flow for demo purposes.</p>
        <div className="mt-6 grid gap-4">
          <input className="input" placeholder="Email" {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' } })} />
          {errors.email && <p className="text-sm text-rose-500">{errors.email.message}</p>}
          <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send Reset Link'}</button>
        </div>
      </form>
    </section>
  );
}
