import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getDashboardStats } from '../api/dashboardApi';
import { 
  MdInventory, 
  MdPeople, 
  MdWarning, 
  MdMonetizationOn,
  MdShoppingCart,
  MdRefresh,
  MdTimeline,
  MdPieChart,
  MdHistory
} from 'react-icons/md';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

// Register ChartJS elements
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { user } = useAuth();
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getDashboardStats();
      if (res && res.success) {
        setStatsData(res.data);
      } else {
        setError('Failed to fetch dashboard statistics');
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
      setError(err.response?.data?.message || 'Error connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Compute stats card options
  const stats = [
    {
      title: 'Total Products',
      value: statsData?.totalProducts ?? 0,
      icon: <MdInventory size={24} className="text-indigo" />,
      borderColor: 'border-primary-subtle',
      textColor: 'text-primary',
      desc: 'Active products registered',
    },
    {
      title: 'Active Suppliers',
      value: statsData?.totalSuppliers ?? 0,
      icon: <MdPeople size={24} className="text-success" />,
      borderColor: 'border-success-subtle',
      textColor: 'text-success',
      desc: 'Registered partner suppliers',
    },
    {
      title: 'Low Stock Items',
      value: statsData?.lowStockCount ?? 0,
      icon: <MdWarning size={24} className="text-warning" />,
      borderColor: 'border-warning-subtle',
      textColor: 'text-warning',
      desc: 'Items below threshold limit (10)',
      highlight: (statsData?.lowStockCount ?? 0) > 0,
    },
    {
      title: 'Total Revenue',
      value: `$${Number(statsData?.totalRevenue ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: <MdMonetizationOn size={24} className="text-info" />,
      borderColor: 'border-info-subtle',
      textColor: 'text-info',
      desc: `${statsData?.totalSales ?? 0} sales transactions`,
    },
    {
      title: 'Total Spend',
      value: `$${Number(statsData?.totalSpend ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: <MdShoppingCart size={24} className="text-danger" />,
      borderColor: 'border-danger-subtle',
      textColor: 'text-danger',
      desc: `${statsData?.totalPurchases ?? 0} purchases recorded`,
    },
  ];

  // Chart 1: Sales Trend Chart Data
  const salesTrendData = {
    labels: statsData?.charts?.salesTrend?.map(item => item._id) || [],
    datasets: [
      {
        label: 'Sales Revenue ($)',
        data: statsData?.charts?.salesTrend?.map(item => item.totalRevenue) || [],
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 230, 0.08)',
        borderWidth: 2.5,
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#4f46e5',
        pointBorderColor: '#fff',
        pointHoverRadius: 6,
      },
    ],
  };

  // Chart 2: Category Distribution Data
  const categoryData = {
    labels: statsData?.charts?.categoryDistribution?.map(item => item._id) || [],
    datasets: [
      {
        data: statsData?.charts?.categoryDistribution?.map(item => item.count) || [],
        backgroundColor: [
          '#6366f1',
          '#10b981',
          '#f59e0b',
          '#06b6d4',
          '#ec4899',
          '#8b5cf6',
          '#3b82f6',
        ],
        borderWidth: 1.5,
        borderColor: '#fff',
      },
    ],
  };

  // Chart 3: Stock Status breakdown data
  const stockStatusData = {
    labels: ['In Stock (>=10)', 'Low Stock (<10)', 'Out of Stock (0)'],
    datasets: [
      {
        data: [
          statsData?.charts?.inventoryStatus?.inStock || 0,
          statsData?.charts?.inventoryStatus?.lowStock || 0,
          statsData?.charts?.inventoryStatus?.outOfStock || 0,
        ],
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderWidth: 1.5,
        borderColor: '#fff',
      },
    ],
  };

  // Helper to resolve operation icons based on action type
  const getActivityIcon = (entityType) => {
    switch (entityType) {
      case 'Product':
        return <MdInventory size={18} className="text-primary" />;
      case 'Supplier':
        return <MdPeople size={18} className="text-info" />;
      case 'Purchase':
        return <MdShoppingCart size={18} className="text-danger" />;
      case 'Sale':
        return <MdMonetizationOn size={18} className="text-success" />;
      default:
        return <MdHistory size={18} className="text-secondary" />;
    }
  };

  // Helper to resolve entity theme classes
  const getActivityTheme = (entityType) => {
    switch (entityType) {
      case 'Product': return 'bg-primary-subtle border-primary-subtle';
      case 'Supplier': return 'bg-info-subtle border-info-subtle';
      case 'Purchase': return 'bg-danger-subtle border-danger-subtle';
      case 'Sale': return 'bg-success-subtle border-success-subtle';
      default: return 'bg-light border-light-subtle';
    }
  };

  return (
    <div className="py-2">
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Welcome back, {user?.name || 'User'}!</h2>
          <p className="text-secondary mb-0">Live stock analytics, system operational logs, and inventory charts.</p>
        </div>
        <button
          onClick={fetchStats}
          disabled={loading}
          className="btn btn-outline-secondary d-flex align-items-center justify-content-center p-2 rounded-2 shadow-sm transition-all"
          title="Refresh Stats"
        >
          <MdRefresh size={20} className={loading ? 'spin-animation' : ''} />
        </button>
      </div>

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5 my-5">
          <div className="spinner-border text-dark" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading Analytics...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger border-0 rounded-3 shadow-sm py-4 text-center">
          <MdWarning size={40} className="text-danger mb-2" />
          <h5 className="fw-bold">Failed to Load Dashboard</h5>
          <p className="mb-0 text-secondary">{error}</p>
        </div>
      ) : (
        <>
          {/* Stats Cards Row */}
          <div className="row g-3 mb-4">
            {stats.map((stat, i) => (
              <div key={i} className="col-12 col-sm-6 col-md-4 col-xl-2.4 flex-fill">
                <div className={`card h-100 shadow-sm border-0 border-start border-4 ${stat.borderColor} rounded-3 hover-shadow transition-all`}>
                  <div className="card-body p-3">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="text-secondary small fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>{stat.title}</span>
                      <div className="bg-light p-2 rounded-circle d-flex align-items-center justify-content-center">
                        {stat.icon}
                      </div>
                    </div>
                    <h4 className={`fw-bold mb-1 ${stat.highlight ? 'text-danger' : 'text-dark'}`}>{stat.value}</h4>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{stat.desc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="row g-3 mb-4">
            {/* Sales Revenue Trend */}
            <div className="col-12 col-lg-7">
              <div className="card shadow-sm border-0 rounded-3 p-3 h-100 hover-shadow transition-all">
                <div className="card-body">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <MdTimeline size={20} className="text-indigo" />
                    <h5 className="fw-bold mb-0 text-dark">Revenue Trend</h5>
                  </div>
                  <div style={{ height: '260px', position: 'relative' }}>
                    {statsData?.charts?.salesTrend?.length === 0 ? (
                      <div className="d-flex justify-content-center align-items-center h-100 bg-light rounded-3 text-secondary small">
                        No sales recorded yet to plot graph.
                      </div>
                    ) : (
                      <Line 
                        data={salesTrendData} 
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: { legend: { display: false } },
                          scales: {
                            y: { grid: { color: '#f1f5f9' }, ticks: { color: '#64748b', font: { family: 'Inter' } } },
                            x: { grid: { display: false }, ticks: { color: '#64748b', font: { family: 'Inter' } } }
                          }
                        }} 
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Category / Stock distributions */}
            <div className="col-12 col-lg-5">
              <div className="card shadow-sm border-0 rounded-3 p-3 h-100 hover-shadow transition-all">
                <div className="card-body">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <MdPieChart size={20} className="text-success" />
                    <h5 className="fw-bold mb-0 text-dark">Inventory Distributions</h5>
                  </div>
                  
                  <div className="row g-2 align-items-center h-100">
                    <div className="col-6 text-center">
                      <span className="text-secondary small fw-medium d-block mb-2">Category Count</span>
                      <div style={{ height: '140px', position: 'relative' }}>
                        {statsData?.charts?.categoryDistribution?.length === 0 ? (
                          <div className="d-flex justify-content-center align-items-center h-100 bg-light rounded-circle text-muted" style={{ fontSize: '0.65rem' }}>
                            Empty
                          </div>
                        ) : (
                          <Doughnut 
                            data={categoryData} 
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: { legend: { display: false }, tooltip: { enabled: true } }
                            }} 
                          />
                        )}
                      </div>
                    </div>
                    <div className="col-6 text-center">
                      <span className="text-secondary small fw-medium d-block mb-2">Stock Alert Levels</span>
                      <div style={{ height: '140px', position: 'relative' }}>
                        {statsData?.totalProducts === 0 ? (
                          <div className="d-flex justify-content-center align-items-center h-100 bg-light rounded-circle text-muted" style={{ fontSize: '0.65rem' }}>
                            Empty
                          </div>
                        ) : (
                          <Doughnut 
                            data={stockStatusData} 
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: { legend: { display: false }, tooltip: { enabled: true } }
                            }} 
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Logs Row */}
          <div className="row g-3">
            {/* Real-time audit log */}
            <div className="col-12 col-lg-8">
              <div className="card shadow-sm border-0 rounded-3 p-3 h-100 hover-shadow transition-all">
                <div className="card-body d-flex flex-column h-100">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <MdHistory size={22} className="text-primary" />
                    <h5 className="fw-bold mb-0 text-dark">System Activity Log</h5>
                  </div>
                  
                  {statsData?.recentActivities?.length === 0 ? (
                    <div className="alert bg-light border-0 rounded-3 text-center py-5 my-auto">
                      <p className="mb-0 fw-semibold text-secondary">No system activities logged yet.</p>
                      <small className="text-muted">Registered events like creations, dispatches, and rollbacks will print here.</small>
                    </div>
                  ) : (
                    <div className="flex-grow-1 overflow-auto" style={{ maxHeight: '350px' }}>
                      <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 text-nowrap">
                          <thead className="table-light text-secondary small fw-bold text-uppercase border-bottom">
                            <tr>
                              <th scope="col" className="py-2.5">User</th>
                              <th scope="col" className="py-2.5">Action</th>
                              <th scope="col" className="py-2.5">Entity</th>
                              <th scope="col" className="py-2.5">Subject</th>
                              <th scope="col" className="py-2.5 text-end">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {statsData?.recentActivities?.map((activity) => (
                              <tr key={activity._id} className="border-bottom-0">
                                <td className="py-2.5 fw-medium text-dark small">
                                  {activity.user}
                                </td>
                                <td className="py-2.5 small">
                                  <span className={`badge border rounded-pill px-2.5 py-1 fw-semibold d-inline-flex align-items-center gap-1 ${getActivityTheme(activity.entityType)}`}>
                                    {getActivityIcon(activity.entityType)}
                                    {activity.action}
                                  </span>
                                </td>
                                <td className="py-2.5 text-secondary small fw-bold">{activity.entityType}</td>
                                <td className="py-2.5 text-dark small text-truncate" style={{ maxWidth: '180px' }} title={activity.entityName}>
                                  {activity.entityName}
                                </td>
                                <td className="py-2.5 text-end text-muted small" style={{ fontSize: '0.75rem' }}>
                                  {new Date(activity.date).toLocaleDateString(undefined, {
                                    month: 'short',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick guide card */}
            <div className="col-12 col-lg-4">
              <div className="card shadow-sm border-0 rounded-3 p-3 h-100 hover-shadow transition-all">
                <div className="card-body">
                  <h5 className="fw-bold mb-3 text-dark">System Guide</h5>
                  
                  <div className="mb-4">
                    <h6 className="fw-bold text-dark small mb-2">🟢 Stock Replenishment</h6>
                    <p className="text-secondary mb-0 small" style={{ lineHeight: '1.4' }}>
                      To add quantities to inventory, go to the **Purchases** module and register incoming supplier invoices. This increments stock automatically.
                    </p>
                  </div>
                  
                  <div className="mb-4">
                    <h6 className="fw-bold text-dark small mb-2">🔴 Stock Outflows</h6>
                    <p className="text-secondary mb-0 small" style={{ lineHeight: '1.4' }}>
                      To deduct product items, register customer orders in the **Sales** page. Quantity sufficiency is checked in real-time.
                    </p>
                  </div>

                  <div className="p-3 bg-light rounded-3">
                    <h6 className="fw-bold text-dark small mb-2">💡 Database Safety</h6>
                    <p className="text-secondary mb-0 small" style={{ lineHeight: '1.4' }}>
                      Supplier removals are restricted if there are active products mapped to them. Delete or reassign product items before deleting a supplier.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
