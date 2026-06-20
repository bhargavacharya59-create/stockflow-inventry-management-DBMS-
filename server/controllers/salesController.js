const Sale = require('../models/Sale');
const Product = require('../models/Product');
const logActivity = require('../utils/activityLogger');

// @desc    Create a new sale (and decrement product stock)
// @route   POST /api/sales
// @access  Private
const createSale = async (req, res, next) => {
  try {
    const { product, quantity, price, customerName } = req.body;

    if (!product || !quantity || price === undefined || !customerName) {
      res.status(400);
      throw new Error('Please fill in all required fields (product, quantity, price, customerName)');
    }

    if (quantity <= 0 || price < 0) {
      res.status(400);
      throw new Error('Quantity must be greater than 0, and price cannot be negative');
    }

    // Verify product exists
    const productItem = await Product.findById(product);
    if (!productItem) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Check if there is sufficient stock
    if (productItem.quantity < quantity) {
      res.status(400);
      throw new Error(`Insufficient stock. Only ${productItem.quantity} units available.`);
    }

    // Create the sale
    const sale = await Sale.create({
      product,
      quantity,
      price,
      customerName,
      createdBy: req.user._id,
    });

    // Deduct stock quantity
    productItem.quantity -= Number(quantity);
    await productItem.save();

    // Log activity
    await logActivity(req.user._id, 'Recorded Sale', 'Sale', productItem.name);

    res.status(201).json({
      success: true,
      data: sale,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all sales
// @route   GET /api/sales
// @access  Private
const getSales = async (req, res, next) => {
  try {
    const sales = await Sale.find({})
      .populate('product', 'name category')
      .populate('createdBy', 'name email')
      .sort({ saleDate: -1 });

    res.json({
      success: true,
      count: sales.length,
      data: sales,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single sale
// @route   GET /api/sales/:id
// @access  Private
const getSaleById = async (req, res, next) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('product', 'name category')
      .populate('createdBy', 'name email');

    if (!sale) {
      res.status(404);
      throw new Error('Sale record not found');
    }

    res.json({
      success: true,
      data: sale,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete/Cancel a sale (and rollback product stock)
// @route   DELETE /api/sales/:id
// @access  Private
const deleteSale = async (req, res, next) => {
  try {
    const sale = await Sale.findById(req.params.id);

    if (!sale) {
      res.status(404);
      throw new Error('Sale record not found');
    }

    // Verify product exists for rollback
    const productItem = await Product.findById(sale.product);
    if (productItem) {
      // Return the sold quantity to stock
      productItem.quantity += sale.quantity;
      await productItem.save();
    }

    await Sale.findByIdAndDelete(req.params.id);

    // Log activity
    await logActivity(req.user._id, 'Cancelled Sale', 'Sale', productItem?.name || 'Deleted Product');

    res.json({
      success: true,
      message: 'Sale removed and stock adjusted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSale,
  getSales,
  getSaleById,
  deleteSale,
};
