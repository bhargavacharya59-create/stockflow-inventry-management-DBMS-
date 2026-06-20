const Product = require('../models/Product');
const logActivity = require('../utils/activityLogger');

// @desc    Create a new product
// @route   POST /api/products
// @access  Private
const createProduct = async (req, res, next) => {
  try {
    const { name, category, price, quantity, supplier, description } = req.body;

    // Validate input fields
    if (!name || !category || price === undefined || quantity === undefined || !supplier) {
      res.status(400);
      throw new Error('Please fill in all required fields (name, category, price, quantity, supplier)');
    }

    if (price < 0 || quantity < 0) {
      res.status(400);
      throw new Error('Price and quantity must be non-negative numbers');
    }

    // Create the product
    const product = await Product.create({
      name,
      category,
      price,
      quantity,
      supplier,
      description: description || '',
      createdBy: req.user._id,
    });

    // Log activity
    await logActivity(req.user._id, 'Created Product', 'Product', product.name);

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all products
// @route   GET /api/products
// @access  Private
const getProducts = async (req, res, next) => {
  try {
    // Optional filtering/searching via query params
    const { search } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const products = await Product.find(query)
      .populate('createdBy', 'name email')
      .populate('supplier', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single product
// @route   GET /api/products/:id
// @access  Private
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('supplier', 'name');

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private
const updateProduct = async (req, res, next) => {
  try {
    const { name, category, price, quantity, supplier, description } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Update fields if provided
    if (name !== undefined) product.name = name;
    if (category !== undefined) product.category = category;
    if (price !== undefined) {
      if (price < 0) {
        res.status(400);
        throw new Error('Price cannot be negative');
      }
      product.price = price;
    }
    if (quantity !== undefined) {
      if (quantity < 0) {
        res.status(400);
        throw new Error('Quantity cannot be negative');
      }
      product.quantity = quantity;
    }
    if (supplier !== undefined) product.supplier = supplier;
    if (description !== undefined) product.description = description;

    const updatedProduct = await product.save();

    // Log activity
    await logActivity(req.user._id, 'Updated Product', 'Product', updatedProduct.name);

    res.json({
      success: true,
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    await Product.findByIdAndDelete(req.params.id);

    // Log activity
    await logActivity(req.user._id, 'Deleted Product', 'Product', product.name);

    res.json({
      success: true,
      message: 'Product removed successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
