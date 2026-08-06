import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { createAgent, deleteAgent, fetchAgents, updateAgent } from '../../redux/userSlice';

const blank = { name: '', email: '', phone: '', city: '', rating: 4.5, image: '' };

export default function ManageAgents() {
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const dispatch = useDispatch();
  const agents = useSelector((state) => state.users.agents.filter((agent) => `${agent.name} ${agent.city}`.toLowerCase().includes(search.toLowerCase())));
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ values: editing || blank });

  useEffect(() => { dispatch(fetchAgents()); }, [dispatch]);

  const onSubmit = async (values) => {
    if (editing) {
      await dispatch(updateAgent({ id: editing.id, values })).unwrap();
      toast.success('Agent updated');
    } else {
      await dispatch(createAgent(values)).unwrap();
      toast.success('Agent added');
    }
    setEditing(null);
    reset(blank);
  };

  const remove = async (id) => {
    await dispatch(deleteAgent(id)).unwrap();
    toast.success('Agent deleted');
  };

  return (
    <div className="grid gap-6">
      <form className="card grid gap-4 p-5" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-2xl font-black">{editing ? 'Edit Agent' : 'Add Agent'}</h1>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Name" {...register('name', { required: true })} />
          <input className="input" placeholder="Email" {...register('email', { required: true })} />
          <input className="input" placeholder="Phone" {...register('phone', { required: true })} />
          <input className="input" placeholder="City" {...register('city', { required: true })} />
          <input className="input" type="number" step="0.1" placeholder="Rating" {...register('rating')} />
          <input className="input" placeholder="Image URL" {...register('image')} />
        </div>
        {Object.keys(errors).length > 0 && <p className="text-sm text-rose-500">All core fields are required.</p>}
        <div className="flex gap-2"><button className="btn btn-primary" disabled={isSubmitting}>{editing ? 'Save Agent' : 'Add Agent'}</button>{editing && <button type="button" className="btn btn-muted" onClick={() => { setEditing(null); reset(blank); }}>Cancel</button>}</div>
      </form>
      <div className="card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-black">Agents</h2>
          <input className="input max-w-sm" placeholder="Search agents" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
          {agents.map((agent) => (
            <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800" key={agent.id}>
              <div className="flex items-center gap-3"><img className="h-14 w-14 rounded-full object-cover" src={agent.image || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'} alt={agent.name} /><div><h3 className="font-black">{agent.name}</h3><p className="text-sm text-slate-500">{agent.city} · {agent.rating}</p></div></div>
              <p className="mt-3 text-sm text-slate-500">{agent.email}<br />{agent.phone}</p>
              <div className="mt-4 flex gap-2"><button className="btn btn-muted" onClick={() => setEditing(agent)}>Edit</button><button className="btn bg-rose-600 text-white" onClick={() => remove(agent.id)}>Delete</button></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
