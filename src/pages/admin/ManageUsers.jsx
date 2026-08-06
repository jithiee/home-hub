import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../../redux/userSlice';

export default function ManageUsers() {
  const [search, setSearch] = useState('');
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase())));
  useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-5 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-black">Manage Users</h1>
        <input className="input max-w-sm" placeholder="Search users" value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm"><thead className="bg-slate-100 dark:bg-slate-800"><tr><th className="p-4">Name</th><th>Email</th><th>Phone</th><th>Role</th><th>City</th></tr></thead><tbody>{users.map((user) => <tr className="border-t border-slate-100 dark:border-slate-800" key={user.id}><td className="p-4 font-semibold">{user.name}</td><td>{user.email}</td><td>{user.phone}</td><td className="capitalize">{user.role}</td><td>{user.city}</td></tr>)}</tbody></table>
      </div>
    </div>
  );
}
