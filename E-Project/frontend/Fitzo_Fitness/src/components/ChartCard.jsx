import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function ChartCard({ title, data, dataKey }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.08)",
      padding: 20,
      borderRadius: 16,
      boxShadow: "0 0 20px rgba(0,0,0,0.3)",
      marginBottom: 20
    }}>
      {title && <h3>{title}</h3>}
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={dataKey} stroke="#0a9396" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
