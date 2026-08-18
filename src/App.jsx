import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './features/auth/context/AuthProvider';
import { PrivacyProvider } from './context/PrivacyContext';
import { PhaseProvider } from './context/PhaseContext';
import { useAuth } from './features/auth/hooks/useAuth';
import { FullScreenSpinner } from './components/Common/LoadingSpinner';
import ErrorBoundary from './components/Common/ErrorBoundary';
import Layout from './components/Layout/Layout';
import Home from './features/dashboard/HomePage';
import Checklist from './features/checklist/ChecklistPage';
import Budget from './features/budget/BudgetPage';
import Guests from './features/guest/GuestsPage';
import Vendors from './features/vendor/VendorsPage';
import Seserahan from './features/seserahan/SeserahanPage';
import Mahar from './features/mahar/MaharPage';
import Administrasi from './features/administrasi/AdministrasiPage';
import Timeline from './features/timeline/TimelinePage';
import Notifications from './features/notifications/NotificationsPage';
import Profile from './features/profile/ProfilePage';
import Login from './features/auth/LoginPage';

// New Sub-feature pages for Lamaran & After Wedding
import Cincin from './features/lamaran/CincinPage';
import Keuangan from './features/afterwedding/KeuanganPage';
import Wishlist from './features/afterwedding/WishlistPage';
import Arsip from './features/afterwedding/ArsipPage';
import Anniversary from './features/afterwedding/AnniversaryPage';
import Honeymoon from './features/afterwedding/HoneymoonPage';

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <FullScreenSpinner message="Loading..." />;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/guests" element={<Guests />} />
        <Route path="/vendors" element={<Vendors />} />
        <Route path="/seserahan" element={<Seserahan />} />
        <Route path="/mahar" element={<Mahar />} />
        <Route path="/administrasi" element={<Administrasi />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />

        {/* Lamaran & After Wedding Sub-pages */}
        <Route path="/cincin" element={<Cincin />} />
        <Route path="/keuangan" element={<Keuangan />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/arsip" element={<Arsip />} />
        <Route path="/anniversary" element={<Anniversary />} />
        <Route path="/honeymoon" element={<Honeymoon />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <PrivacyProvider>
            <PhaseProvider>
              <AppRoutes />
            </PhaseProvider>
          </PrivacyProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
