export interface StatCard {
  label: string;
  value: string | number;
  change: number;
  icon: string;
  color: string;
}

export interface Order {
  id: string;
  customer: string;
  platform: 'netflix' | 'disney' | 'hbo';
  package: string;
  status: 'menunggu' | 'diproses' | 'selesai' | 'gagal';
  price: number;
  date: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  platform: string;
  price: number;
  duration: string;
  active: boolean;
  sold: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  orders: number;
  joinDate: string;
}

export interface RevenueData {
  date: string;
  netflix: number;
  disney: number;
  hbo: number;
}

export const dashboardStats: StatCard[] = [
  {
    label: 'Total Revenue',
    value: 'Rp 45.2M',
    change: 12.5,
    icon: '💰',
    color: 'from-green-600 to-green-400',
  },
  {
    label: 'Total Orders',
    value: '1,234',
    change: 8.2,
    icon: '📦',
    color: 'from-blue-600 to-blue-400',
  },
  {
    label: 'Active Customers',
    value: '856',
    change: 5.1,
    icon: '👥',
    color: 'from-purple-600 to-purple-400',
  },
  {
    label: 'Success Rate',
    value: '98.7%',
    change: 2.3,
    icon: '✓',
    color: 'from-red-600 to-red-400',
  },
];

export const revenueData: RevenueData[] = [
  { date: '1 Jan', netflix: 2400, disney: 1800, hbo: 1500 },
  { date: '2 Jan', netflix: 2600, disney: 1900, hbo: 1400 },
  { date: '3 Jan', netflix: 2200, disney: 2100, hbo: 1800 },
  { date: '4 Jan', netflix: 2800, disney: 1800, hbo: 1600 },
  { date: '5 Jan', netflix: 3100, disney: 2200, hbo: 1900 },
  { date: '6 Jan', netflix: 2900, disney: 2000, hbo: 1700 },
  { date: '7 Jan', netflix: 3200, disney: 2300, hbo: 2100 },
];

export const platformDistribution = [
  { name: 'Netflix', value: 45, color: '#e50914' },
  { name: 'Disney+', value: 35, color: '#113ccf' },
  { name: 'HBO Max', value: 20, color: '#6200ea' },
];

export const recentOrders: Order[] = [
  {
    id: 'ORD-001',
    customer: 'Budi Santoso',
    platform: 'netflix',
    package: 'Premium',
    status: 'selesai',
    price: 159000,
    date: '2024-01-07',
    email: 'budi@example.com',
  },
  {
    id: 'ORD-002',
    customer: 'Siti Nurhaliza',
    platform: 'disney',
    package: 'Standard',
    status: 'selesai',
    price: 89000,
    date: '2024-01-07',
    email: 'siti@example.com',
  },
  {
    id: 'ORD-003',
    customer: 'Ahmad Hidayat',
    platform: 'hbo',
    package: 'Premium',
    status: 'diproses',
    price: 169000,
    date: '2024-01-06',
    email: 'ahmad@example.com',
  },
  {
    id: 'ORD-004',
    customer: 'Dwi Retno',
    platform: 'netflix',
    package: 'Standard',
    status: 'selesai',
    price: 119000,
    date: '2024-01-06',
    email: 'dwi@example.com',
  },
  {
    id: 'ORD-005',
    customer: 'Rini Wijaya',
    platform: 'disney',
    package: 'Premium',
    status: 'menunggu',
    price: 139000,
    date: '2024-01-05',
    email: 'rini@example.com',
  },
  {
    id: 'ORD-006',
    customer: 'Joko Supono',
    platform: 'netflix',
    package: 'Basic',
    status: 'selesai',
    price: 79000,
    date: '2024-01-05',
    email: 'joko@example.com',
  },
  {
    id: 'ORD-007',
    customer: 'Maya Kusuma',
    platform: 'hbo',
    package: 'Standard',
    status: 'selesai',
    price: 129000,
    date: '2024-01-04',
    email: 'maya@example.com',
  },
  {
    id: 'ORD-008',
    customer: 'Rani Pramesti',
    platform: 'netflix',
    package: 'Premium',
    status: 'gagal',
    price: 159000,
    date: '2024-01-04',
    email: 'rani@example.com',
  },
  {
    id: 'ORD-009',
    customer: 'Setia Budi',
    platform: 'disney',
    package: 'Basic',
    status: 'selesai',
    price: 59000,
    date: '2024-01-03',
    email: 'setia@example.com',
  },
  {
    id: 'ORD-010',
    customer: 'Lina Wijaya',
    platform: 'hbo',
    package: 'Premium',
    status: 'selesai',
    price: 169000,
    date: '2024-01-03',
    email: 'lina@example.com',
  },
];

export const products: Product[] = [
  {
    id: 'P001',
    name: 'Netflix Basic',
    platform: 'Netflix',
    price: 79000,
    duration: '1 Bulan',
    active: true,
    sold: 342,
  },
  {
    id: 'P002',
    name: 'Netflix Standard',
    platform: 'Netflix',
    price: 119000,
    duration: '1 Bulan',
    active: true,
    sold: 567,
  },
  {
    id: 'P003',
    name: 'Netflix Premium',
    platform: 'Netflix',
    price: 159000,
    duration: '1 Bulan',
    active: true,
    sold: 325,
  },
  {
    id: 'P004',
    name: 'Disney+ Basic',
    platform: 'Disney+',
    price: 59000,
    duration: '1 Bulan',
    active: true,
    sold: 189,
  },
  {
    id: 'P005',
    name: 'Disney+ Premium',
    platform: 'Disney+',
    price: 139000,
    duration: '1 Bulan',
    active: true,
    sold: 234,
  },
  {
    id: 'P006',
    name: 'HBO Max Standard',
    platform: 'HBO Max',
    price: 129000,
    duration: '1 Bulan',
    active: true,
    sold: 178,
  },
  {
    id: 'P007',
    name: 'HBO Max Premium',
    platform: 'HBO Max',
    price: 169000,
    duration: '1 Bulan',
    active: true,
    sold: 156,
  },
];

export const customers: Customer[] = [
  {
    id: 'C001',
    name: 'Budi Santoso',
    email: 'budi@example.com',
    phone: '082123456789',
    totalSpent: 478000,
    orders: 3,
    joinDate: '2023-06-15',
  },
  {
    id: 'C002',
    name: 'Siti Nurhaliza',
    email: 'siti@example.com',
    phone: '081987654321',
    totalSpent: 267000,
    orders: 3,
    joinDate: '2023-08-22',
  },
  {
    id: 'C003',
    name: 'Ahmad Hidayat',
    email: 'ahmad@example.com',
    phone: '083456789012',
    totalSpent: 338000,
    orders: 2,
    joinDate: '2023-09-10',
  },
  {
    id: 'C004',
    name: 'Dwi Retno',
    email: 'dwi@example.com',
    phone: '084567890123',
    totalSpent: 595000,
    orders: 5,
    joinDate: '2023-05-03',
  },
  {
    id: 'C005',
    name: 'Rini Wijaya',
    email: 'rini@example.com',
    phone: '085678901234',
    totalSpent: 428000,
    orders: 4,
    joinDate: '2023-07-18',
  },
];
