import { useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, User, Dumbbell } from "lucide-react";
import "./auth-glass.css";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Get selected subscription plan from localStorage
      const selectedPlan = JSON.parse(localStorage.getItem('selectedSubscriptionPlan'));

      const registrationData = {
        ...form,
        subscriptionPlan: selectedPlan
      };

      const { data } = await API.post("/auth/register", registrationData);
      login(data);

      // Clear the selected plan from localStorage after successful registration
      localStorage.removeItem('selectedSubscriptionPlan');

      navigate("/dashboard");
    } catch (error) {
      console.error("Registration failed:", error);
      if (error.response && error.response.data && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        alert("Registration failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0b0c0b 0%, #111311 50%, #080808 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background Pattern */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(12, 12, 12, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(3, 3, 3, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(8, 8, 8, 0.1) 0%, transparent 50%)
        `,
        zIndex: 1
      }}></div>

      {/* Floating Elements */}
      <div style={{
        position: "absolute",
        top: "15%",
        right: "10%",
        width: "50px",
        height: "50px",
        background: "linear-gradient(45deg, #ff6b6b, #ee5a24)",
        borderRadius: "50%",
        opacity: 0.1,
        animation: "float 7s ease-in-out infinite"
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "20%",
        left: "15%",
        width: "35px",
        height: "35px",
        background: "linear-gradient(45deg, #00bfff, #0099cc)",
        borderRadius: "50%",
        opacity: 0.1,
        animation: "float 9s ease-in-out infinite reverse"
      }}></div>

      <div className="auth-container">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo-box">
            <Dumbbell size={40} color="white" />
          </div>
          <h1 className="auth-title">
            Join Fitzo Fitness
          </h1>
          <p className="auth-subtitle">
            Start your transformation journey today
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className="form-input-wrapper">
              <User className="form-icon" size={20} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="form-input-wrapper">
              <Mail className="form-icon" size={20} />
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="form-input-wrapper">
              <Lock className="form-icon" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                className="form-input"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/face-register")}
            className="btn-secondary"
          >
            Register with Face ID
          </button>
        </form>

        {/* Links */}
        <div className="auth-links">
          <p className="auth-link-paragraph">
            Already have an account? {" "}
            <Link to="/" className="auth-link">Sign in</Link>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
