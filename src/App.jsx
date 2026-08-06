import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import LoadingSkeleton from './components/LoadingSkeleton';

const Home = lazy(() => import('./pages/Home'));
const Properties = lazy(() => import('./pages/Properties'));
const PropertyDetails = lazy(() => import('./pages/PropertyDetails'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const MyBookings = lazy(() => import('./pages/MyBookings'));
const Profile = lazy(() => import('./pages/Profile'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ManageProperties = lazy(() => import('./pages/admin/ManageProperties'));
const ManageUsers = lazy(() => import('./pages/admin/ManageUsers'));
const ManageAgents = lazy(() => import('./pages/admin/ManageAgents'));
const ManageBookings = lazy(() => import('./pages/admin/ManageBookings'));

function Loader() {
  return <section className="container-pad py-8"><LoadingSkeleton count={3} /></section>;
}

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="properties" element={<Properties />} />
          <Route path="properties/:id" element={<PropertyDetails />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="wishlist" element={<ProtectedRoute roles={['customer', 'admin']}><Wishlist /></ProtectedRoute>} />
          <Route path="bookings" element={<ProtectedRoute roles={['customer', 'admin']}><MyBookings /></ProtectedRoute>} />
          <Route path="profile" element={<ProtectedRoute roles={['customer', 'admin']}><Profile /></ProtectedRoute>} />
          <Route path="admin" element={<ProtectedRoute roles={['admin']}><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="properties" element={<ManageProperties />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="agents" element={<ManageAgents />} />
            <Route path="bookings" element={<ManageBookings />} />
          </Route>
          <Route path="book-visit" element={<Navigate to="/properties" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
