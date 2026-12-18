import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import WebsiteLoader from './Components/WebsiteLoader';
import Dashboard from './Dashboard/Dashboard';
import Exercises from './Dashboard/Exercises';
import Classes from './Dashboard/Classes';
import Schedule from './Dashboard/Schedule';
import WorkoutTracker from './Dashboard/WorkoutTracker';
import UserLayout from './Dashboard/UserLayout';
import FitnessProfilePage from './Components/FitnessProfilePage';
import HeroComponent from './Components/Hero';
import AuthCallback from './Components/AuthCallback';
import AdminLogin from './admincomponents/AdminLogin';
import AdminLayout from './admincomponents/AdminLayout';
import LandingPage from './pages/LandingPage';
import About from './pages/About';
import Contact from './pages/Contact';
import Blogs from './pages/Blogs';
import Login from './pages/Login';
import Register from './pages/Register';
import Payment from './pages/Payment';
import SubscriptionPlans from './Components/SubscriptionPlans';
import LandingNavbar from './components/LandingNavbar';
import Footer from './components/Footer';

const AdminRoute = ({ children }) => {
  const storedUser = localStorage.getItem('currentUser');
  if (!storedUser) {
    return <Navigate to="/" replace />;
  }

  try {
    const user = JSON.parse(storedUser);
    if (user?.role === 'admin') {
      return children;
    }
  } catch (error) {
    localStorage.removeItem('currentUser');
  }

  return <Navigate to="/" replace />;
};



function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = () => {
    setLoading(false);
  };

  if (loading) {
    return <WebsiteLoader onLoadComplete={handleLoadComplete} />;
  }

  return (
    <GoogleOAuthProvider clientId="579935766215-gtkdhliat57njeuej3cola42j1g6u7g1.apps.googleusercontent.com">
      <Router>
      <Routes>
        {/* Landing Pages with Navbar and Footer */}
        <Route path="/" element={<><LandingNavbar /><LandingPage /><Footer /></>} />
        <Route path="/about" element={<><LandingNavbar /><About /><Footer /></>} />
        <Route path="/contact" element={<><LandingNavbar /><Contact /><Footer /></>} />
        <Route path="/blogs" element={<><LandingNavbar /><Blogs /><Footer /></>} />
        
        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/subscription-plans" element={<SubscriptionPlans />} />
        
        {/* Old Routes */}
        <Route path="/old-home" element={<HeroComponent />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/fitness-profile" element={<FitnessProfilePage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route
          path="/admin/*"
          element={(
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          )}
        />
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/workout-tracker" element={<WorkoutTracker />} />
          <Route path="/profile" element={<FitnessProfilePage />} />
        </Route>
      </Routes>
    </Router>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
      style={{ zIndex: 9999 }}
    />
    </GoogleOAuthProvider>
  );
}

export default App;
