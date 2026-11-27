import { Box, Paper, Typography } from "@mui/material";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { month: "Jun", income: 720000, expenses: 410000 },
  { month: "Jul", income: 810000, expenses: 460000 },
  { month: "Aug", income: 780000, expenses: 430000 },
  { month: "Sep", income: 920000, expenses: 510000 },
  { month: "Oct", income: 860000, expenses: 480000 },
  { month: "Nov", income: 960000, expenses: 530000 },
];

const formatCurrency = (value: number) => `₹${(value / 100000).toFixed(1)}L`;

function CollectionChart() {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, height: "100%" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 600 }}>Financial Overview</Typography>
          <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.5 }}>
            Income vs expenses
          </Typography>
        </Box>

        <Typography
          sx={{ fontSize: 12, fontWeight: 600, color: "text.secondary" }}
        >
          Last 6 months
        </Typography>
      </Box>

      <Box sx={{ width: "100%", height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barGap={5}
            margin={{ top: 5, right: 5, left: -15, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#EAECF0"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#8B93A1" }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#8B93A1" }}
              tickFormatter={(value) => `₹${value / 100000}L`}
            />

            <Tooltip
              formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #EAECF0",
                fontSize: 12,
              }}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, paddingBottom: 20 }}
            />

            <Bar
              dataKey="income"
              name="Income"
              fill="#5965D8"
              radius={[4, 4, 0, 0]}
              barSize={16}
            />

            <Bar
              dataKey="expenses"
              name="Expenses"
              fill="#AAB1C1"
              radius={[4, 4, 0, 0]}
              barSize={16}
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}

export default CollectionChart;
