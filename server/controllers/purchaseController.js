const Purchase = require('../models/Purchase');
const Product = require('../models/Product');
const Supplier = require('../models/Supplier');
const logActivity = require('../utils/activityLogger');

// @desc    Create a new purchase (and increment product stock)
// @route   POST /api/purchases
// @access  Private
const createPurchase = async (req, res, next) => {
  try {
    const { product, supplier, quantity, price } = req.body;

    if (!product || !supplier || !quantity || price === undefined) {
      res.status(400);
      throw new Error('Please fill in all required fields (product, supplier, quantity, price)');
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

    // Verify supplier exists
    const supplierItem = await Supplier.findById(supplier);
    if (!supplierItem) {
      res.status(404);
      throw new Error('Supplier not found');
    }

    // Create the purchase
    const purchase = await Purchase.create({
      product,
      supplier,
      quantity,
      price,
      createdBy: req.user._id,
    });

    // Update product quantity in stock
    productItem.quantity += Number(quantity);
    await productItem.save();

    // Log activity
    await logActivity(req.user._id, 'Recorded Purchase', 'Purchase', productItem.name);

    res.status(201).json({
      success: true,
      data: purchase,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all purchases
// @route   GET /api/purchases
// @access  Private
const getPurchases = async (req, res, next) => {
  try {
    const purchases = await Purchase.find({})
      .populate('product', 'name category')
      .populate('supplier', 'name')
      .populate('createdBy', 'name email')
      .sort({ purchaseDate: -1 });

    res.json({
      success: true,
      count: purchases.length,
      data: purchases,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single purchase
// @route   GET /api/purchases/:id
// @access  Private
const getPurchaseById = async (req, res, next) => {
  try {
    const purchase = await Purchase.findById(req.params.id)
      .populate('product', 'name category')
      .populate('supplier', 'name')
      .populate('createdBy', 'name email');

    if (!purchase) {
      res.status(404);
      throw new Error('Purchase record not found');
    }

    res.json({
      success: true,
      data: purchase,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete/Cancel a purchase (and rollback product stock)
// @route   DELETE /api/purchases/:id
// @access  Private
const deletePurchase = async (req, res, next) => {
  try {
    const purchase = await Purchase.findById(req.params.id);

    if (!purchase) {
      res.status(404);
      throw new Error('Purchase record not found');
    }

    // Verify product exists for rollback
    const productItem = await Product.findById(purchase.product);
    if (productItem) {
      // Decrement the quantity (but don't allow it to go negative)
      productItem.quantity = Math.max(0, productItem.quantity - purchase.quantity);
      await productItem.save();
    }

    await Purchase.findByIdAndDelete(req.params.id);

    // Log activity
    await logActivity(req.user._id, 'Cancelled Purchase', 'Purchase', productItem?.name || 'Deleted Product');

    res.json({
      success: true,
      message: 'Purchase removed and stock adjusted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPurchase,
  getPurchases,
  getPurchaseById,
  deletePurchase,
};
