import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import type { ChartData } from "../types/chart";

interface Props {
  data: ChartData[];
}

const Chart = ({ data }: Props) => {
  const chartData = data.map((item) => ({
    date: new Date(item.t).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    price: item.c,
  }));

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mt-8 w-full">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-center md:text-left">
        📈 Stock Price History
      </h2>

      {chartData.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No chart data available.
        </p>
      ) : (
        <div className="w-full overflow-x-auto">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={chartData}
              margin={{
                top: 10,
                right: 20,
                left: -15,
                bottom: 10,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                interval="preserveStartEnd"
              />

              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(value) => `$${value.toFixed(0)}`}
              />

              <Tooltip
                formatter={(value: number) => [
                  `$${value.toFixed(2)}`,
                  "Close Price",
                ]}
              />

              <Line
                type="monotone"
                dataKey="price"
                stroke="#2563eb"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Chart;