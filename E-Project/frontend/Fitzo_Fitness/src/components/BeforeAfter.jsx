import React from 'react';

export default function BeforeAfter({ onComplete }) {
  const transformations = [
    {
      before: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop&crop=face",
      after: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop&crop=face&sat=1.2&bri=1.1",
      title: "John's Transformation",
      description: "Lost 30lbs in 3 months with our Pro plan",
    },
    {
      before: "data:image/jpeg;base64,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",
      after: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7TU-hC5CtxkfR77L3R-4dUkeDK22Bu5fEEQ&s",
      title: "Sarah's Journey",
      description: "Gained muscle and confidence with Elite coaching",
    },
    {
      before: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face",
      after: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face&sat=1.4&bri=1.3",
      title: "Mike's Results",
      description: "Transformed his lifestyle with our nutrition tracking",
    },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000",
      color: "white",
      padding: "60px 20px",
      textAlign: "center",
    }}>
      <h1 style={{
        fontSize: "3.5rem",
        fontWeight: "bold",
        fontFamily: "Oswald', sans-serif",
        marginBottom: "20px",
        background: "linear-gradient(135deg, #e72c74, #ff8800)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        textShadow: "0 0 30px rgba(216, 120, 179, 0.5)",
        animation: "fadeInUp 1s ease-out",
      }}>
        Real Transformations
      </h1>
      <p style={{
        fontSize: "1.3rem",
        marginBottom: "60px",
        opacity: 0.8,
        animation: "fadeInUp 1s ease-out 0.2s both",
      }}>
        See what our members achieve with dedication and our premium plans
      </p>

      <div style={{
  display: "flex",
  flexWrap: "nowrap",      // Prevent wrapping
  justifyContent: "center",
  gap: "30px",
  maxWidth: "1400px",
  margin: "0 auto",
  overflowX: "auto",       // Allow horizontal scrolling if needed
  paddingBottom: "20px",   // Optional: gives space below scroll
}}>

        {transformations.map((item, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "20px",
              padding: "30px",
              width: "400px",
              textAlign: "center",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(0,191,255,0.2)",
              animation: `slideInUp 0.8s ease-out ${index * 0.2 + 0.4}s both`,
            }}
          >
            <h3 style={{
              fontSize: "1.8rem",
              marginBottom: "20px",
              color: "#eb3232",
            }}>
              {item.title}
            </h3>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}>
              <div style={{ textAlign: "center", flex: 1 }}>
                <div style={{
                  position: "relative",
                  width: "120px",
                  height: "160px",
                  borderRadius: "15px",
                  overflow: "hidden",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                  margin: "0 auto 10px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.boxShadow = "0 8px 25px rgba(255,107,107,0.4)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
                }}
                onClick={(e) => {
                  const scanLine = e.currentTarget.querySelector('.scan-line');
                  const afterImage = e.currentTarget.parentElement.nextElementSibling.nextElementSibling.querySelector('.scan-line-after');
                  if (scanLine) {
                    scanLine.style.animation = 'none';
                    setTimeout(() => {
                      scanLine.style.animation = 'scan 2s ease-in-out';
                    }, 10);
                  }
                  if (afterImage) {
                    setTimeout(() => {
                      afterImage.style.animation = 'none';
                      setTimeout(() => {
                        afterImage.style.animation = 'scanAfter 2s ease-in-out';
                      }, 10);
                    }, 500);
                  }
                }}>
                  <img
                    src={item.before}
                    alt="Before"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "all 0.3s ease",
                    }}
                  />
                  <div className="scan-line" style={{
                    position: "absolute",
                    top: "0",
                    left: "0",
                    width: "4px",
                    height: "100%",
                    background: "linear-gradient(180deg, transparent, #ff6b6b, #ff4757, #ff6b6b, transparent)",
                    boxShadow: "0 0 20px rgba(255,107,107,0.8), 0 0 40px rgba(255,71,87,0.6)",
                    opacity: "0",
                    animation: "scan 2s ease-in-out infinite",
                  }}></div>
                  <div style={{
                    position: "absolute",
                    bottom: "0",
                    left: "0",
                    right: "0",
                    background: "linear-gradient(transparent, rgba(255,107,107,0.9))",
                    color: "white",
                    padding: "8px",
                    textAlign: "center",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}>
                    BEFORE
                  </div>
                </div>
              </div>

              <div style={{
                width: "50px",
                height: "4px",
                background: "linear-gradient(90deg, #00bfff, #0099cc)",
                borderRadius: "2px",
                margin: "0 20px",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute",
                  top: "-8px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "16px",
                  height: "16px",
                  background: "linear-gradient(45deg, #00bfff, #0099cc)",
                  borderRadius: "50%",
                  boxShadow: "0 0 10px rgba(0,191,255,0.5)",
                }}></div>
              </div>

              <div style={{ textAlign: "center", flex: 1 }}>
                <div style={{
                  position: "relative",
                  width: "120px",
                  height: "160px",
                  borderRadius: "15px",
                  overflow: "hidden",
                  boxShadow: "0 4px 15px rgba(0,191,255,0.3)",
                  margin: "0 auto 10px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.boxShadow = "0 8px 25px rgba(0,191,255,0.6)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "0 4px 15px rgba(0,191,255,0.3)";
                }}
                onClick={(e) => {
                  const scanLine = e.currentTarget.querySelector('.scan-line-after');
                  if (scanLine) {
                    scanLine.style.animation = 'none';
                    setTimeout(() => {
                      scanLine.style.animation = 'scanAfter 2s ease-in-out';
                    }, 10);
                  }
                }}>
                  <img
                    src={item.after}
                    alt="After"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "all 0.3s ease",
                    }}
                  />
                  <div className="scan-line-after" style={{
                    position: "absolute",
                    top: "0",
                    right: "0",
                    width: "4px",
                    height: "100%",
                    background: "linear-gradient(180deg, transparent, #00bfff, #0099cc, #00bfff, transparent)",
                    boxShadow: "0 0 20px rgba(0,191,255,0.8), 0 0 40px rgba(0,153,204,0.6)",
                    opacity: "0",
                    animation: "scanAfter 2s ease-in-out infinite",
                  }}></div>
                  <div style={{
                    position: "absolute",
                    bottom: "0",
                    left: "0",
                    right: "0",
                    background: "linear-gradient(transparent, rgba(0,191,255,0.9))",
                    color: "white",
                    padding: "8px",
                    textAlign: "center",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}>
                    AFTER
                  </div>
                </div>
              </div>
            </div>

            <p style={{
              fontSize: "1rem",
              opacity: 0.9,
              lineHeight: "1.5",
            }}>
              {item.description}
            </p>
            <p style={{
              fontSize: "0.8rem",
              opacity: 0.7,
              marginTop: "10px",
              fontStyle: "italic",
            }}>
              Click to scan transformation
            </p>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: "60px",
        animation: "fadeInUp 1s ease-out 1s both",
      }}>
        <button
  onClick={onComplete}
  style={{
    background: "linear-gradient(135deg, #00ff37, #cc4100)",
    color: "white",
    border: "none",
    padding: "14px 32px",       // smaller but comfortable
    borderRadius: "30px",        // slightly rounded
    fontSize: "1.1rem",          // smaller font
    fontWeight: "600",
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    boxShadow: "0 6px 20px rgba(0,191,255,0.4)",  // lighter shadow
    transition: "all 0.3s ease",
  }}
  onMouseOver={(e) => {
    e.target.style.transform = "scale(1.05)";
    e.target.style.boxShadow = "0 10px 30px rgba(0,191,255,0.6)";
  }}
  onMouseOut={(e) => {
    e.target.style.transform = "scale(1)";
    e.target.style.boxShadow = "0 6px 20px rgba(0,191,255,0.4)";
  }}
>
  Start Your Transformation
</button>

      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scan {
          0% {
            left: -4px;
            opacity: 0;
            transform: scaleY(0.8);
          }
          10% {
            opacity: 1;
            transform: scaleY(1);
          }
          50% {
            opacity: 1;
            transform: scaleY(1.2);
          }
          90% {
            opacity: 1;
            transform: scaleY(1);
          }
          100% {
            left: calc(100% + 4px);
            opacity: 0;
            transform: scaleY(0.8);
          }
        }

        @keyframes scanAfter {
          0% {
            right: -4px;
            opacity: 0;
            transform: scaleY(0.8);
          }
          10% {
            opacity: 1;
            transform: scaleY(1);
          }
          50% {
            opacity: 1;
            transform: scaleY(1.2);
          }
          90% {
            opacity: 1;
            transform: scaleY(1);
          }
          100% {
            right: calc(100% + 4px);
            opacity: 0;
            transform: scaleY(0.8);
          }
        }
      `}</style>
    </div>
  );
}