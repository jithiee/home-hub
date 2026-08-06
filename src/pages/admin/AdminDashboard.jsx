import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { FaBuilding, FaCalendarCheck, FaUserTie, FaUsers } from 'react-icons/fa';
import { fetchBookings } from '../../redux/bookingSlice';
import { fetchProperties } from '../../redux/propertySlice';
import { fetchAgents, fetchUsers } from '../../redux/userSlice';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const properties = useSelector((state) => state.properties.items);
  const bookings = useSelector((state) => state.bookings.items);
  const users = useSelector((state) => state.users.users);
  const agents = useSelector((state) => state.users.agents);

  useEffect(() => {
    dispatch(fetchProperties());
    dispatch(fetchBookings());
    dispatch(fetchUsers());
    dispatch(fetchAgents());
  }, [dispatch]);

  const cityData = Object.values(properties.reduce((acc, item) => {
    acc[item.city] = acc[item.city] || { city: item.city, count: 0 };
    acc[item.city].count += 1;
    return acc;
  }, {}));
  const statusData = ['pending', 'approved', 'rejected'].map((status) => ({ name: status, value: bookings.filter((item) => item.status === status).length }));

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        {[[users.length, 'Total Users', FaUsers], [properties.length, 'Total Properties', FaBuilding], [agents.length, 'Total Agents', FaUserTie], [bookings.length, 'Total Bookings', FaCalendarCheck]].map(([value, label, Icon]) => (
          <div className="card p-5" key={label}><Icon className="text-2xl text-brand-600" /><p className="mt-4 text-3xl font-black">{value}</p><p className="text-sm text-slate-500">{label}</p></div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-4 text-xl font-black">Properties by City</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={cityData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="city" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#0d9488" radius={[6, 6, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h2 className="mb-4 text-xl font-black">Booking Status</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart><Pie data={statusData} dataKey="value" nameKey="name" outerRadius={100} label>{statusData.map((_, index) => <Cell key={index} fill={['#f59e0b', '#10b981', '#ef4444'][index]} />)}</Pie><Tooltip /></PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
