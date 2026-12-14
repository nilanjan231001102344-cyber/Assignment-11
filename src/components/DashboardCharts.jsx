import { Grid2, Card, CardContent, Typography, Box } from '@mui/material';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { STATUS_COLORS } from '../data/ordersData';

export default function DashboardCharts({ trendData, statusBreakdown }) {
  return (
    <Grid2 container spacing={2.5} sx={{ mb: 3 }}>
      <Grid2 size={{ xs: 12, lg: 8 }}>
        <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3, height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Revenue &amp; Sales Trend
            </Typography>
            {trendData.length === 0 ? (
              <Box sx={{ py: 10, textAlign: 'center', color: 'text.secondary' }}>
                No orders match the selected filters.
              </Box>
            ) : (
              <Box sx={{ width: '100%', height: 310 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="revenue"
                      name="Revenue ($)"
                      stroke="#2563eb"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="sales"
                      name="Sales (Units)"
                      stroke="#16a34a"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            )}
          </CardContent>
        </Card>
      </Grid2>

      <Grid2 size={{ xs: 12, lg: 4 }}>
        <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3, height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Order Status Breakdown
            </Typography>
            {statusBreakdown.length === 0 ? (
              <Box sx={{ py: 10, textAlign: 'center', color: 'text.secondary' }}>
                No order status data available.
              </Box>
            ) : (
              <Box sx={{ width: '100%', height: 310 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusBreakdown}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="48%"
                      innerRadius={52}
                      outerRadius={92}
                      paddingAngle={3}
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {statusBreakdown.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={STATUS_COLORS[entry.name]?.hex || '#64748b'}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            )}
          </CardContent>
        </Card>
      </Grid2>
    </Grid2>
  );
}
