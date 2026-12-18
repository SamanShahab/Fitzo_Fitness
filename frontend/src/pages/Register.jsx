import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

export default function Register() {
  const location = useLocation();
  const selectedPlan = location.state?.plan || JSON.parse(localStorage.getItem('pendingSubscription') || 'null');
  const fromSubscription = location.state?.fromSubscription || false;
  
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const registrationData = {
        name: form.name,
        email: form.email,
        password: form.password,
        subscription: selectedPlan ? {
          plan: selectedPlan.id,
          planName: selectedPlan.name,
          price: selectedPlan.price,
          startDate: new Date().toISOString(),
          status: 'active'
        } : null
      };

      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registrationData)
      });
      
      const data = await response.json();
      
      if (data.success && data.token) {
        const newUser = {
          email: data.user.email,
          name: data.user.name,
          role: data.user.role || 'user',
          _id: data.user.id || data.user._id,
          subscription: data.user.subscription,
          isNewUser: true,
          createdAt: data.user.createdAt || new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        localStorage.setItem('accessToken', data.token);
        localStorage.removeItem('pendingSubscription');
        
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        registeredUsers.push({
          _id: newUser._id,
          user: newUser,
          fitnessGoal: null,
          weight: null,
          height: null
        });
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        
        setIsLoading(false);
        if (selectedPlan) {
          navigate("/payment", { state: { plan: selectedPlan } });
        } else {
          navigate("/fitness-profile");
        }
        return;
      }
    } catch (error) {
      console.log('API registration failed:', error);
    }
    
    setTimeout(() => {
      const newUser = {
        email: form.email,
        name: form.name,
        role: 'user',
        _id: 'user-' + Date.now(),
        subscription: selectedPlan ? {
          plan: selectedPlan.id,
          planName: selectedPlan.name,
          price: selectedPlan.price,
          startDate: new Date().toISOString(),
          status: 'active'
        } : null,
        isNewUser: true,
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      localStorage.setItem('accessToken', 'fallback-token');
      localStorage.removeItem('pendingSubscription');
      
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      registeredUsers.push({
        _id: newUser._id,
        user: newUser,
        fitnessGoal: null,
        weight: null,
        height: null
      });
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      
      if (selectedPlan) {
        navigate("/payment", { state: { plan: selectedPlan } });
      } else {
        navigate("/fitness-profile");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{
        maxWidth: "450px",
        width: "100%",
        background: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(20px)",
        borderRadius: "24px",
        border: "1px solid rgba(59, 130, 246, 0.2)",
        padding: "3rem",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{
            margin: "0 0 0.5rem 0",
            fontSize: "2rem",
            fontWeight: "700",
            color: "#fff"
          }}>
            Create Your Account
          </h1>
          <p style={{
            margin: 0,
            color: "rgba(255, 255, 255, 0.6)"
          }}>
            {selectedPlan ? `Complete registration for ${selectedPlan.name} Plan - ${selectedPlan.price}${selectedPlan.period}` : 'Start your transformation journey today'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{
              display: "block",
              marginBottom: "0.5rem",
              color: "rgba(255, 255, 255, 0.9)",
              fontWeight: "500"
            }}>
              Full Name
            </label>
            <div style={{ position: "relative" }}>
              <User style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#ef4444"
              }} size={20} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "1rem 1rem 1rem 3rem",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "1rem"
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{
              display: "block",
              marginBottom: "0.5rem",
              color: "rgba(255, 255, 255, 0.9)",
              fontWeight: "500"
            }}>
              Email Address
            </label>
            <div style={{ position: "relative" }}>
              <Mail style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#ef4444"
              }} size={20} />
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "1rem 1rem 1rem 3rem",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "1rem"
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{
              display: "block",
              marginBottom: "0.5rem",
              color: "rgba(255, 255, 255, 0.9)",
              fontWeight: "500"
            }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <Lock style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#ef4444"
              }} size={20} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "1rem 3rem 1rem 3rem",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "1rem"
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "1rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "rgba(255, 255, 255, 0.5)",
                  cursor: "pointer"
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "1rem",
              background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
              border: "none",
              borderRadius: "12px",
              color: "white",
              fontSize: "1rem",
              fontWeight: "700",
              cursor: "pointer",
              marginBottom: "1rem",
              transition: "all 0.3s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#000000";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)";
            }}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.2)" }} />
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>OR</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.2)" }} />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                const decoded = jwtDecode(credentialResponse.credential);
                const googleUser = {
                  email: decoded.email,
                  name: decoded.name,
                  role: 'user',
                  _id: 'google-' + Date.now(),
                  subscription: selectedPlan ? {
                    plan: selectedPlan.id,
                    planName: selectedPlan.name,
                    price: selectedPlan.price,
                    startDate: new Date().toISOString(),
                    status: 'active'
                  } : null,
                  isNewUser: true,
                  createdAt: new Date().toISOString()
                };
                localStorage.setItem('currentUser', JSON.stringify(googleUser));
                localStorage.setItem('accessToken', credentialResponse.credential);
                localStorage.removeItem('pendingSubscription');
                
                const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
                registeredUsers.push({
                  _id: googleUser._id,
                  user: googleUser,
                  fitnessGoal: null,
                  weight: null,
                  height: null
                });
                localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
                
                if (selectedPlan) {
                  navigate("/payment", { state: { plan: selectedPlan } });
                } else {
                  navigate("/fitness-profile");
                }
              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />
          </div>
        </form>

        <div style={{ textAlign: "center" }}>
          <p style={{ color: "rgba(255, 255, 255, 0.6)" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#ef4444", textDecoration: "none", fontWeight: "600" }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
