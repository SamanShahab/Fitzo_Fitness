export default function BeforeAfter({ onComplete }) {
  const transformations = [
    {
      before: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop&sat=1.2",
      title: "John's Transformation",
      description: "Lost 30lbs in 3 months"
    },
    {
      before: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=400&fit=crop&sat=1.4",
      title: "Sarah's Journey",
      description: "Gained muscle and confidence"
    },
    {
      before: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&sat=1.4",
      title: "Mike's Results",
      description: "Transformed lifestyle completely"
    }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000",
      color: "white",
      padding: "60px 20px",
      textAlign: "center"
    }}>
      <h1 style={{
        fontSize: "3rem",
        fontWeight: "bold",
        marginBottom: "20px",
        color: "#ffffff",
        animation: "fadeIn 1s ease-out"
      }}>
        Real Transformations
      </h1>
      <p style={{
        fontSize: "1.2rem",
        marginBottom: "50px",
        opacity: 0.8,
        animation: "fadeIn 1s ease-out 0.2s both"
      }}>
        See what our members achieve with dedication
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
        gap: "40px",
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "0 20px"
      }}>
        {transformations.map((item, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "20px",
              padding: "30px",
              border: "1px solid rgba(255, 136, 0, 0.2)",
              backdropFilter: "blur(10px)",
              animation: `slideUp 0.8s ease-out ${index * 0.2}s both`,
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(255, 136, 0, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h3 style={{
              fontSize: "1.8rem",
              marginBottom: "25px",
              color: "#ef4444",
              fontWeight: "bold"
            }}>
              {item.title}
            </h3>

            <div style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              marginBottom: "25px",
              gap: "20px"
            }}>
              <div style={{ textAlign: "center" }}>
                <div style={{
                  width: "140px",
                  height: "180px",
                  borderRadius: "15px",
                  overflow: "hidden",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                  marginBottom: "10px",
                  border: "2px solid #ff6b6b"
                }}>
                  <img
                    src={item.before}
                    alt="Before"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />
                </div>
                <div style={{
                  fontWeight: "bold",
                  color: "#ff6b6b",
                  fontSize: "0.9rem",
                  letterSpacing: "1px"
                }}>
                  BEFORE
                </div>
              </div>

              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px"
              }}>
                <div style={{
                  width: "40px",
                  height: "4px",
                  background: "#3b82f6",
                  borderRadius: "2px"
                }} />
                <div style={{
                  fontSize: "1.5rem",
                  color: "#3b82f6"
                }}>
                  →
                </div>
                <div style={{
                  width: "40px",
                  height: "4px",
                  background: "#3b82f6",
                  borderRadius: "2px"
                }} />
              </div>

              <div style={{ textAlign: "center" }}>
                <div style={{
                  width: "140px",
                  height: "180px",
                  borderRadius: "15px",
                  overflow: "hidden",
                  boxShadow: "0 8px 20px rgba(0,191,255,0.3)",
                  marginBottom: "10px",
                  border: "2px solid #00bfff"
                }}>
                  <img
                    src={item.after}
                    alt="After"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />
                </div>
                <div style={{
                  fontWeight: "bold",
                  color: "#00bfff",
                  fontSize: "0.9rem",
                  letterSpacing: "1px"
                }}>
                  AFTER
                </div>
              </div>
            </div>

            <p style={{
              fontSize: "1.1rem",
              opacity: 0.9,
              lineHeight: "1.6",
              color: "#fff"
            }}>
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: "60px",
        animation: "fadeIn 1s ease-out 1s both"
      }}>
        <button
          onClick={onComplete}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "16px 40px",
            borderRadius: "30px",
            fontSize: "1.1rem",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 8px 25px rgba(239, 68, 68, 0.4)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 12px 35px rgba(239, 68, 68, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 8px 25px rgba(239, 68, 68, 0.4)";
          }}
        >
          Start Your Transformation
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
