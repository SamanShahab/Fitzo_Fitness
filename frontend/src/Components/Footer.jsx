import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      background: "rgba(10, 10, 10, 0.95)",
      color: "white",
      padding: "3rem 2rem 2rem",
      borderTop: "1px solid rgba(255, 136, 0, 0.1)",
      marginTop: "auto"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "2rem"
      }}>
        <div>
          <h3 style={{
            margin: "0 0 1rem 0",
            fontSize: "1.5rem",
            fontWeight: "700",
            color: "#ef4444"
          }}>
            Fitzo Fitness
          </h3>
          <p style={{
            margin: "0 0 1rem 0",
            color: "rgba(255, 255, 255, 0.8)",
            lineHeight: "1.6"
          }}>
            Transform your life with our comprehensive fitness platform.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="#" style={{ color: "#ef4444" }}><Facebook size={20} /></a>
            <a href="#" style={{ color: "#ef4444" }}><Twitter size={20} /></a>
            <a href="#" style={{ color: "#ef4444" }}><Instagram size={20} /></a>
          </div>
        </div>

        <div>
          <h4 style={{
            margin: "0 0 1rem 0",
            fontSize: "1.2rem",
            fontWeight: "600",
            color: "#ef4444"
          }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none" }}>Home</Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/about" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none" }}>About</Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/blogs" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none" }}>Blogs</Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/contact" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none" }}>Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{
            margin: "0 0 1rem 0",
            fontSize: "1.2rem",
            fontWeight: "600",
            color: "#ef4444"
          }}>
            Contact Us
          </h4>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
            <Mail size={16} style={{ marginRight: "0.5rem", color: "#ef4444" }} />
            <span style={{ color: "rgba(255, 255, 255, 0.8)" }}>info@fitzofitness.com</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
            <Phone size={16} style={{ marginRight: "0.5rem", color: "#ef4444" }} />
            <span style={{ color: "rgba(255, 255, 255, 0.8)" }}>+1 (555) 123-4567</span>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <MapPin size={16} style={{ marginRight: "0.5rem", color: "#ef4444" }} />
            <span style={{ color: "rgba(255, 255, 255, 0.8)" }}>123 Fitness Street</span>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: "1200px",
        margin: "2rem auto 0",
        textAlign: "center",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        paddingTop: "2rem",
        color: "rgba(255, 255, 255, 0.6)",
        fontSize: "0.9rem"
      }}>
        <p>&copy; 2024 Fitzo Fitness. All rights reserved.</p>
      </div>
    </footer>
  );
}
