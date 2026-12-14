export const ORDER_STATUSES = ['Completed', 'Processing', 'Pending', 'Cancelled'];

export const ORDER_CATEGORIES = [
  'Electronics',
  'Apparel',
  'Home & Kitchen',
  'Books',
  'Accessories',
];

export const STATUS_COLORS = {
  Completed: { hex: '#16a34a', chipColor: 'success', bg: '#dcfce7', text: '#166534' },
  Processing: { hex: '#2563eb', chipColor: 'info', bg: '#dbeafe', text: '#1e40af' },
  Pending: { hex: '#d97706', chipColor: 'warning', bg: '#fef3c7', text: '#92400e' },
  Cancelled: { hex: '#dc2626', chipColor: 'error', bg: '#fee2e2', text: '#991b1b' },
};

export const ORDERS_DATASET = [
  { id: 'ORD-1041', date: '2026-12-01', customerId: 'CUST-01', customerName: 'Ananya Roy', category: 'Electronics', items: 2, amount: 840, status: 'Completed' },
  { id: 'ORD-1042', date: '2026-12-01', customerId: 'CUST-02', customerName: 'Vikram Patel', category: 'Apparel', items: 3, amount: 195, status: 'Completed' },
  { id: 'ORD-1043', date: '2026-12-02', customerId: 'CUST-03', customerName: 'Sneha Iyer', category: 'Home & Kitchen', items: 1, amount: 320, status: 'Processing' },
  { id: 'ORD-1044', date: '2026-12-03', customerId: 'CUST-04', customerName: 'Kabir Mehta', category: 'Books', items: 4, amount: 112, status: 'Completed' },
  { id: 'ORD-1045', date: '2026-12-04', customerId: 'CUST-05', customerName: 'Priya Das', category: 'Accessories', items: 2, amount: 145, status: 'Cancelled' },
  { id: 'ORD-1046', date: '2026-12-05', customerId: 'CUST-01', customerName: 'Ananya Roy', category: 'Electronics', items: 1, amount: 1190, status: 'Completed' },
  { id: 'ORD-1047', date: '2026-12-06', customerId: 'CUST-06', customerName: 'Arjun Kapoor', category: 'Home & Kitchen', items: 2, amount: 460, status: 'Pending' },
  { id: 'ORD-1048', date: '2026-12-07', customerId: 'CUST-07', customerName: 'Divya Menon', category: 'Apparel', items: 5, amount: 280, status: 'Completed' },
  { id: 'ORD-1049', date: '2026-12-08', customerId: 'CUST-08', customerName: 'Rishi Verma', category: 'Electronics', items: 1, amount: 650, status: 'Processing' },
  { id: 'ORD-1050', date: '2026-12-09', customerId: 'CUST-09', customerName: 'Neha Singh', category: 'Books', items: 3, amount: 88, status: 'Completed' },
  { id: 'ORD-1051', date: '2026-12-10', customerId: 'CUST-10', customerName: 'Siddharth Rao', category: 'Accessories', items: 2, amount: 210, status: 'Pending' },
  { id: 'ORD-1052', date: '2026-12-10', customerId: 'CUST-02', customerName: 'Vikram Patel', category: 'Electronics', items: 1, amount: 520, status: 'Completed' },
  { id: 'ORD-1053', date: '2026-12-11', customerId: 'CUST-11', customerName: 'Kavya Nair', category: 'Home & Kitchen', items: 3, amount: 390, status: 'Completed' },
  { id: 'ORD-1054', date: '2026-12-12', customerId: 'CUST-12', customerName: 'Rohan Joshi', category: 'Apparel', items: 2, amount: 165, status: 'Cancelled' },
  { id: 'ORD-1055', date: '2026-12-12', customerId: 'CUST-03', customerName: 'Sneha Iyer', category: 'Accessories', items: 4, amount: 240, status: 'Processing' },
  { id: 'ORD-1056', date: '2026-12-13', customerId: 'CUST-13', customerName: 'Tara Bose', category: 'Electronics', items: 2, amount: 980, status: 'Completed' },
  { id: 'ORD-1057', date: '2026-12-13', customerId: 'CUST-14', customerName: 'Nikhil Gupta', category: 'Books', items: 6, amount: 156, status: 'Pending' },
  { id: 'ORD-1058', date: '2026-12-14', customerId: 'CUST-15', customerName: 'Aditi Sharma', category: 'Home & Kitchen', items: 2, amount: 540, status: 'Completed' },
  { id: 'ORD-1059', date: '2026-12-14', customerId: 'CUST-06', customerName: 'Arjun Kapoor', category: 'Apparel', items: 3, amount: 230, status: 'Processing' },
];
