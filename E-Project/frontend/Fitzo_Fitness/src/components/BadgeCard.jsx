export default function BadgeCard({ badge }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.08)",
      padding: 15,
      borderRadius: 16,
      boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      textAlign: "center",
      marginBottom: 10
    }}>
      <h4>🏆 {badge.title}</h4>
      <p>{badge.description}</p>
      <small>Earned on: {new Date(badge.earnedAt).toLocaleDateString()}</small>
    </div>
  );
}
