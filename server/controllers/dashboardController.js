const Product = require('../models/Product');
const Supplier = require('../models/Supplier');
const Sale = require('../models/Sale');
const Purchase = require('../models/Purchase');
const ActivityLog = require('../models/ActivityLog');

// @desc    Get dashboard statistics & analytics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments({});
    const totalSuppliers = await Supplier.countDocuments({});
    
    // Low stock count (quantity < 10)
    const lowStockCount = await Product.countDocuments({ quantity: { $lt: 10 } });

    // Total purchase transactions and total spending
    const totalPurchases = await Purchase.countDocuments({});
    const purchases = await Purchase.find({});
    const totalSpend = purchases.reduce((acc, p) => acc + (p.totalPrice || 0), 0);

    // Total sales transactions and total revenue
    const totalSales = await Sale.countDocuments({});
    const sales = await Sale.find({});
    const totalRevenue = sales.reduce((acc, s) => acc + (s.totalPrice || 0), 0);

    // 1. Product Category Distribution
    const categoryDistribution = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          value: { $sum: { $multiply: ['$price', '$quantity'] } }
        }
      },
      { $sort: { count: -1 } }
    ]);

    // 2. Sales Trend (Last 7 sales days)
    const salesTrend = await Sale.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$saleDate' } },
          totalRevenue: { $sum: '$totalPrice' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } },
      { $limit: 7 }
    ]);

    // 3. Inventory Summary Status
    const outOfStock = await Product.countDocuments({ quantity: 0 });
    const lowStock = await Product.countDocuments({ quantity: { $gt: 0, $lt: 10 } });
    const inStock = await Product.countDocuments({ quantity: { $gte: 10 } });

    // 4. Fetch the 10 most recent activity logs
    const activities = await ActivityLog.find({})
      .populate('user', 'name email')
      .sort({ timestamp: -1 })
      .limit(10);

    // Format activities for clean display
    const formattedActivities = activities.map(act => ({
      _id: act._id,
      user: act.user?.name || 'System User',
      action: act.action,
      entityType: act.entityType,
      entityName: act.entityName,
      date: act.timestamp,
    }));

    res.json({
      success: true,
      data: {
        totalProducts,
        totalSuppliers,
        lowStockCount,
        totalPurchases,
        totalSales,
        totalRevenue,
        totalSpend,
        recentActivities: formattedActivities,
        charts: {
          categoryDistribution,
          salesTrend,
          inventoryStatus: {
            inStock,
            lowStock,
            outOfStock
          }
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};
