import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Subscription() {
  const [subscription, setSubscription] = useState({});
  const [tier, setTier] = useState("");
  const { user } = useContext(AuthContext);

  const fetchSubscription = async () => {
    const { data } = await API.get("/subscription");
    setSubscription(data);
  };

  const handleUpgrade = async () => {
    if (!tier) {
      window.scrollTo(0, 0);
      toast.error("Select a subscription tier", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          background: "linear-gradient(135deg, #ff4757 0%, #ff6b6b 100%)",
          color: "white",
          borderRadius: "10px",
          boxShadow: "0 8px 24px rgba(255, 71, 87, 0.3)",
          fontSize: "1rem",
          fontWeight: "600",
          padding: "16px"
        }
      });
      return;
    }
    try {
      window.scrollTo(0, 0);
      const { data } = await API.post("/subscription/upgrade", { tier });
      setSubscription(data);
      toast.success(`Subscription upgraded to ${data.tier}! 🎉`, {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          background: "linear-gradient(135deg, #00ff15 0%, #9c27b0 100%)",
          color: "white",
          borderRadius: "10px",
          boxShadow: "0 8px 24px rgba(0, 191, 255, 0.3)",
          fontSize: "1rem",
          fontWeight: "600",
          padding: "16px"
        }
      });
    } catch (error) {
      window.scrollTo(0, 0);
      toast.error("Upgrade failed. Please try again.", {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          background: "linear-gradient(135deg, #ff4757 0%, #ff6b6b 100%)",
          color: "white",
          borderRadius: "10px",
          boxShadow: "0 8px 24px rgba(255, 71, 87, 0.3)",
          fontSize: "1rem",
          fontWeight: "600",
          padding: "16px"
        }
      });
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, []);

  return (
    <div style={{ padding: 40, background: "#000", minHeight: "100vh", color: "white" }}>
      <h1>💳 Subscription</h1>
      <p>Current Tier: <strong>{subscription.tier || "Free"}</strong></p>
      <p>Expires: {subscription.endDate ? new Date(subscription.endDate).toDateString() : "N/A"}</p>

      <div className="card" style={{
        background: "#000",
        border: "1px solid #00bfff",
        borderRadius: 12,
        padding: 20,
        maxWidth: 400,
        marginTop: 30
      }}>
        <h3>Upgrade Subscription</h3>
        <select onChange={(e) => setTier(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
          <option value="">Select Tier</option>
          <option value="Pro">Pro</option>
          <option value="Premium">Premium</option>
        </select>
        <button
          onClick={handleUpgrade}
          style={{
            marginTop: 15,
            background: "#00bfff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 20,
            cursor: "pointer"
          }}
        >
          Upgrade
        </button>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        style={{
          zIndex: 9999,
          top: "0px"
        }}
      />
    </div>
  );
}
