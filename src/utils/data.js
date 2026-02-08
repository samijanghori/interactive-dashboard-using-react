import { subDays, format } from 'date-fns';

// Generate sample data for the past 30 days
const generateTimeLabels = () => {
  const days = 30;
  const labels = [];
  for (let i = days; i >= 0; i--) {
    labels.push(format(subDays(new Date(), i), 'MMM dd'));
  }
  return labels;
};

export const salesData = {
  labels: generateTimeLabels(),
  datasets: [
    {
      label: 'Online Sales',
      data: Array.from({ length: 31 }, () => Math.floor(Math.random() * 5000) + 2000),
      borderColor: '#4361ee',
      backgroundColor: 'rgba(67, 97, 238, 0.1)',
      tension: 0.4,
      fill: true,
    },
    {
      label: 'In-Store Sales',
      data: Array.from({ length: 31 }, () => Math.floor(Math.random() * 3000) + 1000),
      borderColor: '#f72585',
      backgroundColor: 'rgba(247, 37, 133, 0.1)',
      tension: 0.4,
      fill: true,
    }
  ]
};

export const usersData = {
  labels: ['New Visitors', 'Active Users', 'Returning Users', 'Inactive Users'],
  datasets: [
    {
      data: [35, 25, 20, 20],
      backgroundColor: [
        '#4361ee',
        '#4cc9f0',
        '#f72585',
        '#f8961e'
      ],
      borderWidth: 2,
      borderColor: '#ffffff'
    }
  ]
};

export const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Revenue (Millions)',
      data: [45, 52, 48, 61, 58, 72],
      backgroundColor: 'rgba(67, 97, 238, 0.8)',
      borderColor: '#4361ee',
      borderWidth: 2,
      borderRadius: 10,
      borderSkipped: false,
    }
  ]
};

export const trafficData = {
  labels: ['Direct', 'Organic Search', 'Social Media', 'Email', 'Ads'],
  datasets: [
    {
      label: 'Traffic',
      data: [30, 25, 20, 15, 10],
      backgroundColor: [
        'rgba(67, 97, 238, 0.7)',
        'rgba(76, 201, 240, 0.7)',
        'rgba(247, 37, 133, 0.7)',
        'rgba(248, 150, 30, 0.7)',
        'rgba(106, 13, 173, 0.7)'
      ],
    }
  ]
};

export const statsCards = [
  {
    title: 'Total Sales',
    value: '124,500',
    change: '+12.5%',
    icon: '💰',
    color: '#4361ee'
  },
  {
    title: 'Active Users',
    value: '3,842',
    change: '+8.2%',
    icon: '👥',
    color: '#4cc9f0'
  },
  {
    title: 'Avg. Order',
    value: '245',
    change: '+5.3%',
    icon: '📦',
    color: '#f72585'
  },
  {
    title: 'Conversion Rate',
    value: '3.42%',
    change: '+2.1%',
    icon: '📈',
    color: '#f8961e'
  }
];

export const timeFilters = [
  { id: '7d', label: 'Last 7 Days' },
  { id: '30d', label: 'Last 30 Days' },
  { id: '90d', label: 'Last 90 Days' },
  { id: '1y', label: 'Last Year' }
];