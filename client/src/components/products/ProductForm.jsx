import { useState, useEffect } from 'react';
import { getSuppliers } from '../../api/supplierApi';

const ProductForm = ({ initialData, onSubmit, onClose, title, isSubmitting }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    supplier: '',
    description: '',
  });

  const [suppliersList, setSuppliersList] = useState([]);
  const [loadingSuppliers, setLoadingSuppliers] = useState(true);
  const [errors, setErrors] = useState({});

  // Load suppliers list on mount
  useEffect(() => {
    const fetchSuppliersData = async () => {
      try {
        const res = await getSuppliers();
        if (res && res.success) {
          setSuppliersList(res.data);
        }
      } catch (err) {
        console.error('Error fetching suppliers list:', err);
      } finally {
        setLoadingSuppliers(false);
      }
    };
    fetchSuppliersData();
  }, []);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        category: initialData.category || '',
        price: initialData.price !== undefined ? initialData.price : '',
        quantity: initialData.quantity !== undefined ? initialData.quantity : '',
        supplier: initialData.supplier?._id || initialData.supplier || '',
        description: initialData.description || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    
    if (formData.price === '' || formData.price === null) {
      newErrors.price = 'Price is required';
    } else if (Number(formData.price) < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    if (formData.quantity === '' || formData.quantity === null) {
      newErrors.quantity = 'Quantity is required';
    } else if (Number(formData.quantity) < 0) {
      newErrors.quantity = 'Quantity cannot be negative';
    } else if (!Number.isInteger(Number(formData.quantity))) {
      newErrors.quantity = 'Quantity must be a whole number';
    }

    if (!formData.supplier) newErrors.supplier = 'Supplier is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    });
  };

  const categories = [
    'Electronics',
    'Clothing',
    'Food & Beverage',
    'Furniture',
    'Pharmaceuticals',
    'Office Supplies',
    'Automotive',
    'Other',
  ];

  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content border-0 shadow-lg rounded-3">
          <div className="modal-header bg-dark text-white border-bottom-0 rounded-top-3">
            <h5 className="modal-title fw-bold">{title}</h5>
            <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4">
              {/* Product Name */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label small fw-semibold text-secondary">Product Name *</label>
                <input
                  type="text"
                  className={`form-control rounded-2 ${errors.name ? 'is-invalid' : ''}`}
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Dell XPS 15 Laptop"
                  disabled={isSubmitting}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              {/* Category */}
              <div className="mb-3">
                <label htmlFor="category" className="form-label small fw-semibold text-secondary">Category *</label>
                <select
                  className={`form-select rounded-2 ${errors.category ? 'is-invalid' : ''}`}
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  disabled={isSubmitting}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <div className="invalid-feedback">{errors.category}</div>}
              </div>

              <div className="row">
                {/* Price */}
                <div className="col-md-6 mb-3">
                  <label htmlFor="price" className="form-label small fw-semibold text-secondary">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    className={`form-control rounded-2 ${errors.price ? 'is-invalid' : ''}`}
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    disabled={isSubmitting}
                  />
                  {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                </div>

                {/* Quantity */}
                <div className="col-md-6 mb-3">
                  <label htmlFor="quantity" className="form-label small fw-semibold text-secondary">Quantity *</label>
                  <input
                    type="number"
                    step="1"
                    className={`form-control rounded-2 ${errors.quantity ? 'is-invalid' : ''}`}
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="0"
                    disabled={isSubmitting}
                  />
                  {errors.quantity && <div className="invalid-feedback">{errors.quantity}</div>}
                </div>
              </div>

              {/* Supplier */}
              <div className="mb-3">
                <label htmlFor="supplier" className="form-label small fw-semibold text-secondary">Supplier *</label>
                {loadingSuppliers ? (
                  <div className="spinner-border spinner-border-sm text-secondary d-block mt-2" role="status">
                    <span className="visually-hidden">Loading suppliers...</span>
                  </div>
                ) : suppliersList.length === 0 ? (
                  <div className="text-danger small mt-2">
                    No suppliers registered. Please register a supplier first in the Suppliers module.
                  </div>
                ) : (
                  <select
                    className={`form-select rounded-2 ${errors.supplier ? 'is-invalid' : ''}`}
                    id="supplier"
                    name="supplier"
                    value={formData.supplier}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  >
                    <option value="">Select a supplier</option>
                    {suppliersList.map((sup) => (
                      <option key={sup._id} value={sup._id}>{sup.name}</option>
                    ))}
                  </select>
                )}
                {errors.supplier && <div className="invalid-feedback">{errors.supplier}</div>}
              </div>

              {/* Description */}
              <div className="mb-0">
                <label htmlFor="description" className="form-label small fw-semibold text-secondary">Description</label>
                <textarea
                  className="form-control rounded-2"
                  id="description"
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Optional details about the product..."
                  disabled={isSubmitting}
                ></textarea>
              </div>
            </div>
            <div className="modal-footer border-top-0 p-4 pt-0">
              <button
                type="button"
                className="btn btn-light rounded-2 px-4"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-dark rounded-2 px-4 d-flex align-items-center"
                disabled={isSubmitting || suppliersList.length === 0}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Saving...
                  </>
                ) : (
                  'Save Product'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
