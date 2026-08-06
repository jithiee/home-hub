import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { createProperty, deleteProperty, fetchProperties, updateProperty } from '../../redux/propertySlice';
import { fetchAgents } from '../../redux/userSlice';
import { formatPrice } from '../../utils/format';

const blank = {
  title: '',
  price: '',
  city: '',
  location: '',
  bedrooms: 2,
  bathrooms: 2,
  area: '',
  type: 'Apartment',
  listingType: 'Sale',
  rating: 4.5,
  agentId: '',
  featured: false,
  image: '',
  description: '',
};

export default function ManageProperties() {
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();
  const properties = useSelector((state) => state.properties.items);
  const agents = useSelector((state) => state.users.agents);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ values: editing || blank });

  useEffect(() => {
    dispatch(fetchProperties());
    dispatch(fetchAgents());
  }, [dispatch]);

  const filtered = useMemo(() => properties.filter((item) => `${item.title} ${item.city} ${item.location}`.toLowerCase().includes(search.toLowerCase())), [properties, search]);
  const pageSize = 5;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const onSubmit = async (values) => {
    const payload = {
      ...values,
      price: Number(values.price),
      bedrooms: Number(values.bedrooms),
      bathrooms: Number(values.bathrooms),
      area: Number(values.area),
      rating: Number(values.rating),
      featured: Boolean(values.featured),
      images: values.image ? [values.image] : editing?.images || ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
      amenities: editing?.amenities || ['Parking', 'Security'],
      nearby: editing?.nearby || ['Metro', 'Hospital'],
      specifications: editing?.specifications || { facing: 'East', floor: '2 of 8', furnishing: 'Semi furnished' },
    };
    delete payload.image;
    if (editing) {
      await dispatch(updateProperty({ id: editing.id, values: payload })).unwrap();
      toast.success('Property updated');
    } else {
      await dispatch(createProperty(payload)).unwrap();
      toast.success('Property added');
    }
    setEditing(null);
    reset(blank);
  };

  const edit = (property) => {
    setEditing({ ...property, image: property.images?.[0] || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (id) => {
    await dispatch(deleteProperty(id)).unwrap();
    toast.success('Property deleted');
  };

  return (
    <div className="grid gap-6">
      <form className="card grid gap-4 p-5" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-2xl font-black">{editing ? 'Edit Property' : 'Add Property'}</h1>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Title" {...register('title', { required: 'Title required' })} />
          <input className="input" type="number" placeholder="Price" {...register('price', { required: 'Price required' })} />
          <input className="input" placeholder="City" {...register('city', { required: 'City required' })} />
          <input className="input" placeholder="Location" {...register('location', { required: 'Location required' })} />
          <select className="input" {...register('type')}><option>Apartment</option><option>Villa</option><option>House</option><option>Office</option><option>Commercial</option></select>
          <select className="input" {...register('listingType')}><option>Sale</option><option>Rent</option></select>
          <input className="input" type="number" placeholder="Bedrooms" {...register('bedrooms')} />
          <input className="input" type="number" placeholder="Bathrooms" {...register('bathrooms')} />
          <input className="input" type="number" placeholder="Area" {...register('area', { required: 'Area required' })} />
          <input className="input" type="number" step="0.1" placeholder="Rating" {...register('rating')} />
          <select className="input" {...register('agentId', { required: 'Agent required' })}><option value="">Select Agent</option>{agents.map((agent) => <option key={agent.id} value={agent.id}>{agent.name}</option>)}</select>
          <input className="input" placeholder="Image URL" {...register('image')} />
        </div>
        {Object.keys(errors).length > 0 && <p className="text-sm text-rose-500">Please complete the required fields.</p>}
        <textarea className="input min-h-24" placeholder="Description" {...register('description', { required: 'Description required' })} />
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" {...register('featured')} /> Featured</label>
        <div className="flex gap-2">
          <button className="btn btn-primary" disabled={isSubmitting}>{editing ? 'Save Changes' : 'Add Property'}</button>
          {editing && <button type="button" className="btn btn-muted" onClick={() => { setEditing(null); reset(blank); }}>Cancel</button>}
        </div>
      </form>
      <div className="card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-black">Properties</h2>
          <input className="input max-w-sm" placeholder="Search properties" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800"><tr><th className="p-4">Title</th><th>City</th><th>Type</th><th>Price</th><th>Actions</th></tr></thead>
            <tbody>{rows.map((property) => <tr className="border-t border-slate-100 dark:border-slate-800" key={property.id}><td className="p-4 font-semibold">{property.title}</td><td>{property.city}</td><td>{property.type}</td><td>{formatPrice(property.price, property.listingType)}</td><td className="flex gap-2 py-3"><button className="btn btn-muted" onClick={() => edit(property)}>Edit</button><button className="btn bg-rose-600 text-white" onClick={() => remove(property.id)}>Delete</button></td></tr>)}</tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 text-sm">
          <span>Page {page} of {pages}</span>
          <div className="flex gap-2"><button className="btn btn-muted" disabled={page === 1} onClick={() => setPage((value) => value - 1)}>Prev</button><button className="btn btn-muted" disabled={page === pages} onClick={() => setPage((value) => value + 1)}>Next</button></div>
        </div>
      </div>
    </div>
  );
}
