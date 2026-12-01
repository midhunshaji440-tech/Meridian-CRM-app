import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { LoginPage, RegisterPage } from './pages/AuthPages.jsx';
import CustomersPage from './pages/CustomersPage.jsx';

export default function App() {
  return <Routes><Route path="/" element={<Navigate to="/customers" replace />} /><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /><Route element={<ProtectedRoute />}><Route path="/customers" element={<CustomersPage />} /></Route><Route path="*" element={<Navigate to="/" replace />} /></Routes>;
}
