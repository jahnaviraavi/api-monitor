import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function ChartView({ data }) {
  const chartData = data
    .slice()
    .reverse()
    .map((item, index) => ({
      run: `Run ${index + 1}`,
      time: item.response_time_ms,
    }));

  return (
    <div style={{ width: "100%", height: 280 }}>
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="run" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="time" stroke="#4f6ef7" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartView;