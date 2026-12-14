import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Chip,
} from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import {
  ORDER_CATEGORIES,
  ORDER_STATUSES,
  ORDERS_DATASET,
  STATUS_COLORS,
} from './data/ordersData';
import KpiWidgets from './components/KpiWidgets';
import DashboardCharts from './components/DashboardCharts';
import RecentOrdersTable from './components/RecentOrdersTable';

export default function App() {
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-14');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredOrders = useMemo(() => {
    return ORDERS_DATASET.filter((order) => {
      if (startDate && order.date < startDate) return false;
      if (endDate && order.date > endDate) return false;
      if (categoryFilter !== 'ALL' && order.category !== categoryFilter) return false;
      if (statusFilter !== 'ALL' && order.status !== statusFilter) return false;
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [startDate, endDate, categoryFilter, statusFilter]);

  const metrics = useMemo(() => {
    const activeOrders = filteredOrders.filter((o) => o.status !== 'Cancelled');
    const revenue = activeOrders.reduce((sum, o) => sum + o.amount, 0);
    const salesUnits = activeOrders.reduce((sum, o) => sum + o.items, 0);
    const uniqueCustomers = new Set(filteredOrders.map((o) => o.customerId)).size;
    return {
      revenue,
      salesUnits,
      totalOrders: filteredOrders.length,
      uniqueCustomers,
    };
  }, [filteredOrders]);

  const trendData = useMemo(() => {
    const byDate = {};
    filteredOrders.forEach((order) => {
      if (!byDate[order.date]) {
        byDate[order.date] = { date: order.date, revenue: 0, sales: 0 };
      }
      if (order.status !== 'Cancelled') {
        byDate[order.date].revenue += order.amount;
        byDate[order.date].sales += order.items;
      }
    });
    return Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredOrders]);

  const statusBreakdown = useMemo(() => {
    const counts = {};
    filteredOrders.forEach((order) => {
      counts[order.status] = (counts[order.status] || 0) + 1;
    });
    return ORDER_STATUSES.filter((s) => counts[s] > 0).map((status) => ({
      name: status,
      value: counts[status],
    }));
  }, [filteredOrders]);

  const handleResetFilters = () => {
    setStartDate('2026-12-01');
    setEndDate('2026-12-14');
    setCategoryFilter('ALL');
    setStatusFilter('ALL');
  };

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="h4" fontWeight={800}>
              Order Management Analytics
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monitor revenue, sales trends, order status indicators, and customer activity
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {ORDER_STATUSES.map((status) => (
              <Chip
                key={status}
                size="small"
                label={status}
                sx={{
                  bgcolor: STATUS_COLORS[status].bg,
                  color: STATUS_COLORS[status].text,
                  fontWeight: 700,
                }}
              />
            ))}
          </Stack>
        </Stack>

        <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3, mb: 3 }}>
          <CardContent>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={2}
              alignItems={{ xs: 'stretch', md: 'center' }}
            >
              <TextField
                label="From Date"
                type="date"
                size="small"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{ minWidth: 165 }}
              />
              <TextField
                label="To Date"
                type="date"
                size="small"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{ minWidth: 165 }}
              />
              <FormControl size="small" sx={{ minWidth: 185 }}>
                <InputLabel id="cat-filter-label">Category</InputLabel>
                <Select
                  labelId="cat-filter-label"
                  label="Category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <MenuItem value="ALL">All Categories</MenuItem>
                  {ORDER_CATEGORIES.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 175 }}>
                <InputLabel id="status-filter-label">Status</InputLabel>
                <Select
                  labelId="status-filter-label"
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="ALL">All Statuses</MenuItem>
                  {ORDER_STATUSES.map((st) => (
                    <MenuItem key={st} value={st}>
                      {st}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Button
                variant="outlined"
                startIcon={<RestartAltIcon />}
                onClick={handleResetFilters}
                sx={{ ml: { md: 'auto' } }}
              >
                Reset
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <KpiWidgets
          revenue={metrics.revenue}
          salesUnits={metrics.salesUnits}
          totalOrders={metrics.totalOrders}
          uniqueCustomers={metrics.uniqueCustomers}
        />

        <DashboardCharts trendData={trendData} statusBreakdown={statusBreakdown} />

        <RecentOrdersTable orders={filteredOrders} />
      </Container>
    </Box>
  );
}
