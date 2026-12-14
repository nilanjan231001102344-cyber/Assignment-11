import { Grid2, Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';

const fmtCurrency = (val) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    val
  );

export default function KpiWidgets({ revenue, salesUnits, totalOrders, uniqueCustomers }) {
  const widgets = [
    {
      title: 'Revenue',
      value: fmtCurrency(revenue),
      subtitle: 'Excluding cancelled orders',
      icon: <AttachMoneyIcon />,
      color: '#16a34a',
      bg: '#dcfce7',
    },
    {
      title: 'Sales',
      value: salesUnits.toLocaleString(),
      subtitle: 'Total units sold',
      icon: <TrendingUpIcon />,
      color: '#2563eb',
      bg: '#dbeafe',
    },
    {
      title: 'Orders',
      value: totalOrders.toLocaleString(),
      subtitle: 'Matching current filters',
      icon: <ShoppingBagIcon />,
      color: '#7c3aed',
      bg: '#ede9fe',
    },
    {
      title: 'Customers',
      value: uniqueCustomers.toLocaleString(),
      subtitle: 'Active unique buyers',
      icon: <PeopleAltIcon />,
      color: '#d97706',
      bg: '#fef3c7',
    },
  ];

  return (
    <Grid2 container spacing={2.5} sx={{ mb: 3 }}>
      {widgets.map((w) => (
        <Grid2 key={w.title} size={{ xs: 12, sm: 6, md: 3 }}>
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
            <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  {w.title}
                </Typography>
                <Typography variant="h4" fontWeight={700} sx={{ my: 0.5 }}>
                  {w.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {w.subtitle}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: w.bg, color: w.color, width: 48, height: 48 }}>
                {w.icon}
              </Avatar>
            </CardContent>
          </Card>
        </Grid2>
      ))}
    </Grid2>
  );
}
