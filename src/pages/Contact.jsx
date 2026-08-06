import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaEnvelope, FaMapMarkedAlt, FaPhone } from 'react-icons/fa';

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const onSubmit = async () => {
    toast.success('Message sent');
    reset();
  };
  return (
    <section className="container-pad grid gap-8 py-12 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="font-bold text-brand-600">Contact</p>
        <h1 className="mt-2 text-4xl font-black">Talk to HomeHub</h1>
        <p className="mt-4 text-slate-500 dark:text-slate-400">Need help shortlisting, booking a visit, or listing a property? Our team is ready.</p>
        <div className="mt-8 grid gap-4">
          {[['hello@homehub.com', FaEnvelope], ['+91 90000 44444', FaPhone], ['Indiranagar, Bengaluru', FaMapMarkedAlt]].map(([text, Icon]) => (
            <div className="card flex items-center gap-4 p-4" key={text}><Icon className="text-brand-600" /><strong>{text}</strong></div>
          ))}
        </div>
      </div>
      <form className="card grid gap-4 p-6" onSubmit={handleSubmit(onSubmit)}>
        <input className="input" placeholder="Name" {...register('name', { required: 'Name is required' })} />
        {errors.name && <p className="text-sm text-rose-500">{errors.name.message}</p>}
        <input className="input" placeholder="Email" {...register('email', { required: 'Email is required' })} />
        <input className="input" placeholder="Subject" {...register('subject', { required: 'Subject is required' })} />
        <textarea className="input min-h-36" placeholder="Message" {...register('message', { required: 'Message is required' })} />
        <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send Message'}</button>
      </form>
    </section>
  );
}
