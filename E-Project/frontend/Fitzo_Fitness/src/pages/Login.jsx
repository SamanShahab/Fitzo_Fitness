import { useState, useContext, useEffect } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Dumbbell, User } from "lucide-react";
import "./auth-glass.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
      });
      window.google.accounts.id.renderButton(
        document.getElementById("google-signin-button"),
        { theme: "outline", size: "large" }
      );
    }
  }, []);

  const handleGoogleResponse = async (response) => {
    try {
      setIsLoading(true);
      // Get selected subscription plan from localStorage
      const selectedPlan = JSON.parse(localStorage.getItem('selectedSubscriptionPlan'));

      const googleData = {
        token: response.credential,
        subscriptionPlan: selectedPlan
      };
      const { data } = await API.post("/auth/google", googleData);
      if (data && data.token) {
        login(data);
        // Clear the selected plan from localStorage after successful login
        localStorage.removeItem('selectedSubscriptionPlan');
        navigate("/dashboard");
      } else {
        alert("Google sign-in failed. Please register first.");
      }
    } catch (error) {
      console.error("Google sign-in failed:", error);
      if (error.response && error.response.data && error.response.data.message === "User not registered. Please register first.") {
        alert("User not registered. Please register first.");
      } else {
        alert("Google sign-in failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Get selected subscription plan from localStorage
      const selectedPlan = JSON.parse(localStorage.getItem('selectedSubscriptionPlan'));

      const loginData = {
        ...form,
        subscriptionPlan: selectedPlan
      };

      const { data } = await API.post("/auth/login", loginData);
      login(data);

      // Clear the selected plan from localStorage after successful login
      localStorage.removeItem('selectedSubscriptionPlan');

      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      if (error.response && error.response.data && error.response.data.message === "User not registered. Please register first.") {
        alert("User not registered. Please register first.");
      } else {
        alert("Login failed. Please check your credentials.");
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
        top: "10%",
        left: "10%",
        width: "60px",
        height: "60px",
        background: "linear-gradient(45deg, #00bfff, #0099cc)",
        borderRadius: "50%",
        opacity: 0.1,
        animation: "float 6s ease-in-out infinite"
      }}></div>
      <div style={{
        position: "absolute",
        top: "60%",
        right: "15%",
        width: "40px",
        height: "40px",
        background: "linear-gradient(45deg, #9c27b0, #7b1fa2)",
        borderRadius: "50%",
        opacity: 0.1,
        animation: "float 8s ease-in-out infinite reverse"
      }}></div>

      <div className="auth-container">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo-box">
            <Dumbbell size={40} color="white" />
          </div>
          <h1 className="auth-title">
            Welcome Back
          </h1>
          <p className="auth-subtitle">
            Sign in to continue your fitness journey
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">
              Email Address
            </label>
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
            <label className="form-label">
              Password
            </label>
            <div className="form-input-wrapper">
              <Lock className="form-icon" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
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
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div className="auth-divider">
          <div className="divider-line"></div>
          <span className="divider-text">or</span>
          <div className="divider-line"></div>
        </div>

        {/* Google Sign In */}
        <div id="google-signin-button" style={{ marginBottom: "24px" }}></div>

        {/* Links */}
        <div className="auth-links">
          <p className="auth-link-paragraph">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="auth-link"
            >
              Sign up
            </Link>
          </p>
          <p className="auth-link-paragraph">
            <Link
              to="/face-login"
              className="auth-link auth-link-secondary"
            >
              Sign in with Face ID
            </Link>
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
