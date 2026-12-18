import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState, useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Navbar from "./components/LandingNavbar";
import Sidebar from "./components/Sidebar";
import Intro from "./components/Intro";
import LandingPage from "./pages/LandingPage";
import BeforeAfter from "./components/BeforeAfter";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Nutrition from "./pages/Nutrition";
import Progress from "./pages/Progress";
import Badges from "./pages/Badges";
import Community from "./pages/Community";
import Mood from "./pages/Mood";
import Photos from "./pages/Photos";
import Voice from "./pages/Voice";
import Trainer from "./pages/Trainer";
import Admin from "./pages/Admin";
import FaceLogin from "./pages/FaceLogin";
import FaceRegister from "./pages/FaceRegister";
import Subscription from "./pages/Subscription";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blogs from "./pages/Blogs";

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

function AppContent() {
  const [showIntro, setShowIntro] = useState(true);
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedSubscriptionPlan, setSelectedSubscriptionPlan] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  const handleBeforeAfterComplete = () => {
    setShowBeforeAfter(false);
    navigate('/register');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Hide Navbar/Sidebar on login/register screens and landing page
  const hideNavAndSidebar = ["/login", "/register", "/face-login", "/"].includes(location.pathname);

  return (
    <>
      {showIntro ? (
        <Intro onComplete={handleIntroComplete} />
      ) : showBeforeAfter ? (
        <BeforeAfter onComplete={handleBeforeAfterComplete} />
      ) : (
        <>
          {!hideNavAndSidebar && <Navbar onMenuClick={toggleSidebar} />}
          {!hideNavAndSidebar && <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
          <div style={{
            marginLeft: !hideNavAndSidebar && sidebarOpen ? "320px" : "0",
            transition: "margin-left 0.3s ease-in-out",
            padding: "0",
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
            color: "white",
          }}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/workouts" element={<Workouts />} />
              <Route path="/nutrition" element={<Nutrition />} />
              <Route path="/progress" element={<Progress />} />
              <Route path="/badges" element={<Badges />} />
              <Route path="/community" element={<Community />} />
              <Route path="/mood" element={<Mood />} />
              <Route path="/photos" element={<Photos />} />
              <Route path="/voice" element={<Voice />} />
              <Route path="/trainer" element={<Trainer />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/face-login" element={<FaceLogin />} />
              <Route path="/face-register" element={<FaceRegister />} />
              <Route path="/subscription" element={<Subscription />} />
              <Route path="/About" element={<About />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/Blogs" element={<Blogs />} />
            </Routes>
          </div>
        </>
      )}
    </>
  );
}

export default App;
