import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      // background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
      color: "white",
      padding: "3rem 2rem 2rem",
      borderTop: "1px solid rgba(0, 191, 255, 0.1)",
      marginTop: "auto"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "2rem"
      }}>
        {/* Company Info */}
        <div>
          <h3 style={{
            margin: "0 0 1rem 0",
            fontSize: "1.5rem",
            fontWeight: "700",
            background: "linear-gradient(135deg, #e98847 0%, #c294ca 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            Fitzo Fitness
          </h3>
          <p style={{
            margin: "0 0 1rem 0",
            color: "rgba(255, 255, 255, 0.8)",
            lineHeight: "1.6"
          }}>
            Transform your life with our comprehensive fitness platform. Track workouts, monitor nutrition, and achieve your goals.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="#" style={{ color: "#00ff22", transition: "color 0.3s" }}
               onMouseEnter={(e) => e.target.style.color = "#9c27b0"}
               onMouseLeave={(e) => e.target.style.color = "#47d135"}>
              <Facebook size={20} />
            </a>
            <a href="#" style={{ color: "#00ff22", transition: "color 0.3s" }}
               onMouseEnter={(e) => e.target.style.color = "#9c27b0"}
               onMouseLeave={(e) => e.target.style.color = "#47d135"}>
              <Twitter size={20} />
            </a>
            <a href="#" style={{ color: "#00ff22", transition: "color 0.3s" }}
               onMouseEnter={(e) => e.target.style.color = "#9c27b0"}
               onMouseLeave={(e) => e.target.style.color = "#47d135"}>
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{
            margin: "0 0 1rem 0",
            fontSize: "1.2rem",
            fontWeight: "600",
            color: "#f8981b"
          }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none", transition: "color 0.3s" }}
                    onMouseEnter={(e) => e.target.style.color = "#00bfff"}
                    onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}>
                Home
              </Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/about" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none", transition: "color 0.3s" }}
                    onMouseEnter={(e) => e.target.style.color = "#00bfff"}
                    onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}>
                About
              </Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/Blogs" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none", transition: "color 0.3s" }}
                    onMouseEnter={(e) => e.target.style.color = "#00bfff"}
                    onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}>
                Blogs
              </Link>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <Link to="/contact" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none", transition: "color 0.3s" }}
                    onMouseEnter={(e) => e.target.style.color = "#00bfff"}
                    onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{
            margin: "0 0 1rem 0",
            fontSize: "1.2rem",
            fontWeight: "600",
            color: "#f8981b"
          }}>
            Contact Us
          </h4>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
            <Mail size={16} style={{ marginRight: "0.5rem", color: "#00ff22" }} />
            <span style={{ color: "rgba(255, 255, 255, 0.8)" }}>info@fitzofitness.com</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
            <Phone size={16} style={{ marginRight: "0.5rem", color: "#00ff22" }} />
            <span style={{ color: "rgba(255, 255, 255, 0.8)" }}>+1 (555) 123-4567</span>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <MapPin size={16} style={{ marginRight: "0.5rem", color: "#00ff22" }} />
            <span style={{ color: "rgba(255, 255, 255, 0.8)" }}>123 Fitness Street, Health City</span>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 style={{
            margin: "0 0 1rem 0",
            fontSize: "1.2rem",
            fontWeight: "600",
            color: "#f8981b"
          }}>
            Stay Updated
          </h4>
          <p style={{ margin: "0 0 1rem 0", color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem" }}>
            Subscribe to our newsletter for the latest fitness tips and updates.
          </p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: "0.5rem",
                border: "1px solid rgba(0, 191, 255, 0.3)",
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.1)",
                color: "white",
                fontSize: "0.9rem"
              }}
            />
           
          </div>
           <button style={{
              padding: "0.5rem 1rem",
              background: "linear-gradient(135deg, #ff8800 0%, #9c27b0 100%)",
              border: "none",
              borderRadius: "6px",
              color: "white",
              cursor: "pointer",
              fontSize: "0.9rem",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            >
              Subscribe
            </button>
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
        <p>&copy; 2024 Fitzo Fitness. All rights reserved. | Privacy Policy | Terms of Service</p>
      </div>
    </footer>
  );
}
