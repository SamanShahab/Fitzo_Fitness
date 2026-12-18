export default function Card({ title, children }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.08)",
      padding: 20,
      borderRadius: 16,
      boxShadow: "0 0 20px rgba(0,0,0,0.3)",
      marginBottom: 20
    }}>
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}
