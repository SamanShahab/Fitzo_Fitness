import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

export default function Login() {
  const location = useLocation();
  const message = location.state?.message;
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const pendingSubscription = JSON.parse(localStorage.getItem('pendingSubscription') || 'null');
    
    setTimeout(() => {
      if (form.email === 'admin@admin.com' && form.password === '12345678') {
        const adminUser = {
          email: form.email,
          role: 'admin',
          name: 'Admin',
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('currentUser', JSON.stringify(adminUser));
        localStorage.setItem('accessToken', 'admin-token-' + Date.now());
        navigate("/admin");
      } else {
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const existingUser = registeredUsers.find(u => u.user?.email === form.email);
        
        if (existingUser) {
          // Load complete user data from registeredUsers array
          const regularUser = {
            ...existingUser.user,
            isNewUser: false
          };
          
          localStorage.setItem('currentUser', JSON.stringify(regularUser));
          localStorage.setItem('accessToken', 'user-token-' + Date.now());
        } else {
          // Create new user if not found
          const regularUser = {
            email: form.email,
            role: 'user',
            name: form.email.split('@')[0],
            isNewUser: false,
            createdAt: new Date().toISOString()
          };
          
          localStorage.setItem('currentUser', JSON.stringify(regularUser));
          localStorage.setItem('accessToken', 'user-token-' + Date.now());
          
          registeredUsers.push({
            _id: Date.now().toString(),
            user: regularUser,
            fitnessGoal: null,
            weight: null,
            height: null
          });
          localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        }
        
        if (pendingSubscription) {
          navigate("/payment", { state: { plan: pendingSubscription } });
          localStorage.removeItem('pendingSubscription');
        } else {
          navigate("/dashboard");
        }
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
          {message && (
            <div style={{
              padding: "1rem",
              marginBottom: "1rem",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              borderRadius: "12px",
              color: "#10b981"
            }}>
              {message}
            </div>
          )}
          <h1 style={{
            margin: "0 0 0.5rem 0",
            fontSize: "2rem",
            fontWeight: "700",
            color: "#fff"
          }}>
            Sign In to Your Account
          </h1>
          <p style={{
            margin: 0,
            color: "rgba(255, 255, 255, 0.6)"
          }}>
            Enter your credentials to access your account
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
                placeholder="Enter your password"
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
            onMouseEnter={(e) => e.currentTarget.style.background = "#000000"}
            onMouseLeave={(e) => e.currentTarget.style.background = "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"}
          >
            {isLoading ? "Signing In..." : "Sign In"}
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
                const pendingSubscription = JSON.parse(localStorage.getItem('pendingSubscription') || 'null');
                
                const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
                const existingUser = registeredUsers.find(u => u.user?.email === decoded.email);
                
                if (existingUser) {
                  // Load complete user data from registeredUsers array
                  const googleUser = {
                    ...existingUser.user,
                    isNewUser: false
                  };
                  
                  localStorage.setItem('currentUser', JSON.stringify(googleUser));
                  localStorage.setItem('accessToken', credentialResponse.credential);
                } else {
                  // Create new user if not found
                  const googleUser = {
                    email: decoded.email,
                    name: decoded.name,
                    role: 'user',
                    _id: 'google-' + Date.now(),
                    isNewUser: false,
                    createdAt: new Date().toISOString()
                  };
                  
                  localStorage.setItem('currentUser', JSON.stringify(googleUser));
                  localStorage.setItem('accessToken', credentialResponse.credential);
                  
                  registeredUsers.push({
                    _id: googleUser._id,
                    user: googleUser,
                    fitnessGoal: null,
                    weight: null,
                    height: null
                  });
                  localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
                }
                
                if (pendingSubscription) {
                  navigate("/payment", { state: { plan: pendingSubscription } });
                  localStorage.removeItem('pendingSubscription');
                } else {
                  navigate("/dashboard");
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
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#ef4444", textDecoration: "none", fontWeight: "600" }}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
