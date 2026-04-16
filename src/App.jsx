import { Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import PreviousButton from './components/layout/PreviousButton';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import FavoritesPage from './pages/FavoritesPage';
import HostelDetailsPage from './pages/HostelDetailsPage';
import PaymentPage from "./pages/PaymentPage";

import { useAuth } from './context/AuthContext';
import { useState } from "react";

import GsapLoader from "./pages/GsapLoader";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* 🚀 GSAP LOADER */}
      {loading && <GsapLoader onFinish={() => setLoading(false)} />}

      {/* 🚀 MAIN APP */}
      {!loading && (
        <div className="app-shell">
          <Navbar />
          <PreviousButton />

          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/hostels/:hostelId" element={<HostelDetailsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/payment/:id" element={<PaymentPage />} />

              <Route
                path="/favorites"
                element={
                  <PrivateRoute>
                    <FavoritesPage />
                  </PrivateRoute>
                }
              />
            </Routes>
          </AnimatePresence>
        </div>
      )}
    </>
  );
}

export default App;