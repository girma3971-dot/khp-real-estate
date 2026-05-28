/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PropertyProvider } from './context/PropertyContext';
import { AuthProvider } from './context/AuthContext';
import { MessageProvider } from './context/MessageContext';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/layout/AdminLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Public Pages
import Home from './pages/public/Home';
import Rentals from './pages/public/Rentals';
import PropertyDetails from './pages/public/PropertyDetails';
import Services from './pages/public/Services';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import NotFound from './pages/public/NotFound';

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ManageProperties from './pages/admin/ManageProperties';
import PropertyForm from './pages/admin/PropertyForm';
import Messages from './pages/admin/Messages';

export default function App() {
  return (
    <AuthProvider>
      <PropertyProvider>
        <MessageProvider>
          <HashRouter>
            <Routes>
              {/* Public Marketing Domain */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<Home />} />
                <Route path="rentals" element={<Rentals />} />
                <Route path="property/:id" element={<PropertyDetails />} />
                <Route path="services" element={<Services />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
              </Route>

              {/* Admin Authentication Domain */}
              <Route path="/admin/login" element={<Login />} />

              {/* Admin Protected Domain */}
              <Route path="/admin" element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="properties" element={<ManageProperties />} />
                  <Route path="properties/add" element={<PropertyForm />} />
                  <Route path="properties/edit/:id" element={<PropertyForm />} />
                  <Route path="messages" element={<Messages />} />
                </Route>
              </Route>

              {/* Fallback */}
              <Route path="*" element={<PublicLayout />}>
                <Route index element={<NotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </MessageProvider>
      </PropertyProvider>
    </AuthProvider>
  );
}
