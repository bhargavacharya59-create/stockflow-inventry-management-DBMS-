const Supplier = require('../models/Supplier');
const Product = require('../models/Product');
const logActivity = require('../utils/activityLogger');

// @desc    Create a new supplier
// @route   POST /api/suppliers
// @access  Private
const createSupplier = async (req, res, next) => {
  try {
    const { name, contactPerson, email, phone, address } = req.body;

    if (!name || !email || !phone) {
      res.status(400);
      throw new Error('Please fill in all required fields (name, email, phone)');
    }

    const supplier = await Supplier.create({
      name,
      contactPerson: contactPerson || '',
      email,
      phone,
      address: address || '',
      createdBy: req.user._id,
    });

    // Log activity
    await logActivity(req.user._id, 'Registered Supplier', 'Supplier', supplier.name);

    res.status(201).json({
      success: true,
      data: supplier,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all suppliers
// @route   GET /api/suppliers
// @access  Private
const getSuppliers = async (req, res, next) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { contactPerson: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const suppliers = await Supplier.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: suppliers.length,
      data: suppliers,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single supplier
// @route   GET /api/suppliers/:id
// @access  Private
const getSupplierById = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id).populate('createdBy', 'name email');

    if (!supplier) {
      res.status(404);
      throw new Error('Supplier not found');
    }

    res.json({
      success: true,
      data: supplier,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a supplier
// @route   PUT /api/suppliers/:id
// @access  Private
const updateSupplier = async (req, res, next) => {
  try {
    const { name, contactPerson, email, phone, address } = req.body;

    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      res.status(404);
      throw new Error('Supplier not found');
    }

    if (name !== undefined) supplier.name = name;
    if (contactPerson !== undefined) supplier.contactPerson = contactPerson;
    if (email !== undefined) supplier.email = email;
    if (phone !== undefined) supplier.phone = phone;
    if (address !== undefined) supplier.address = address;

    const updatedSupplier = await supplier.save();

    // Log activity
    await logActivity(req.user._id, 'Updated Supplier', 'Supplier', updatedSupplier.name);

    res.json({
      success: true,
      data: updatedSupplier,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a supplier
// @route   DELETE /api/suppliers/:id
// @access  Private
const deleteSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      res.status(404);
      throw new Error('Supplier not found');
    }

    // Check if supplier has any active products
    const productExists = await Product.findOne({ supplier: req.params.id });
    if (productExists) {
      res.status(400);
      throw new Error('Cannot delete supplier associated with active products. Please reassign or delete the products first.');
    }

    await Supplier.findByIdAndDelete(req.params.id);

    // Log activity
    await logActivity(req.user._id, 'Deleted Supplier', 'Supplier', supplier.name);

    res.json({
      success: true,
      message: 'Supplier removed successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
};
