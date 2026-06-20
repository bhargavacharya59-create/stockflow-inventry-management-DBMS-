const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'Please select a product'],
    },
    quantity: {
      type: Number,
      required: [true, 'Please enter quantity'],
      min: [1, 'Quantity must be at least 1'],
    },
    price: {
      type: Number,
      required: [true, 'Please enter sales price'],
      min: [0, 'Price cannot be negative'],
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    customerName: {
      type: String,
      required: [true, 'Please enter customer name'],
      trim: true,
    },
    saleDate: {
      type: Date,
      default: Date.now,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save hook to calculate totalPrice
saleSchema.pre('validate', function () {
  if (this.quantity && this.price !== undefined) {
    this.totalPrice = this.quantity * this.price;
  }
});

module.exports = mongoose.model('Sale', saleSchema);
