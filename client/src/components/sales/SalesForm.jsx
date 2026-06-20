import { useState, useEffect } from 'react';
import { getProducts } from '../../api/productApi';

const SalesForm = ({ onSubmit, onClose, isSubmitting }) => {
  const [formData, setFormData] = useState({
    product: '',
    customerName: '',
    quantity: '',
    price: '',
  });

  const [products, setProducts] = useState([]);
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const prodRes = await getProducts();
        if (prodRes && prodRes.success) {
          // Filter to show only products with stock available, or list all but highlight empty ones
          setProducts(prodRes.data);
        }
      } catch (err) {
        console.error('Error fetching sales form options:', err);
      } finally {
        setLoadingOptions(false);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'product') {
      const prod = products.find((p) => p._id === value);
      setSelectedProductDetails(prod || null);
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.product) {
      newErrors.product = 'Please select a product';
    }
    
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    }

    if (!formData.quantity) {
      newErrors.quantity = 'Quantity is required';
    } else if (Number(formData.quantity) <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    } else if (!Number.isInteger(Number(formData.quantity))) {
      newErrors.quantity = 'Quantity must be a whole number';
    } else if (selectedProductDetails && Number(formData.quantity) > selectedProductDetails.quantity) {
      newErrors.quantity = `Insufficient stock. Only ${selectedProductDetails.quantity} units available.`;
    }

    if (formData.price === '' || formData.price === null) {
      newErrors.price = 'Price is required';
    } else if (Number(formData.price) < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...formData,
      quantity: Number(formData.quantity),
      price: Number(formData.price),
    });
  };

  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content border-0 shadow-lg rounded-3">
          <div className="modal-header bg-dark text-white border-bottom-0 rounded-top-3">
            <h5 className="modal-title fw-bold">Record New Sale</h5>
            <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4">
              {loadingOptions ? (
                <div className="d-flex justify-content-center align-items-center py-4">
                  <div className="spinner-border text-secondary" role="status">
                    <span className="visually-hidden">Loading form options...</span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Customer Name */}
                  <div className="mb-3">
                    <label htmlFor="customerName" className="form-label small fw-semibold text-secondary">Customer Name *</label>
                    <input
                      type="text"
                      className={`form-control rounded-2 ${errors.customerName ? 'is-invalid' : ''}`}
                      id="customerName"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      placeholder="e.g. Acme Corp / Jane Smith"
                      disabled={isSubmitting}
                    />
                    {errors.customerName && <div className="invalid-feedback">{errors.customerName}</div>}
                  </div>

                  {/* Product */}
                  <div className="mb-3">
                    <label htmlFor="product" className="form-label small fw-semibold text-secondary">Product *</label>
                    {products.length === 0 ? (
                      <div className="text-danger small mt-1">No products available in database.</div>
                    ) : (
                      <select
                        className={`form-select rounded-2 ${errors.product ? 'is-invalid' : ''}`}
                        id="product"
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        disabled={isSubmitting}
                      >
                        <option value="">Select product to sell</option>
                        {products.map((p) => (
                          <option key={p._id} value={p._id} disabled={p.quantity <= 0}>
                            {p.name} (Stock: {p.quantity}) - Original Price: ${Number(p.price).toFixed(2)}
                          </option>
                        ))}
                      </select>
                    )}
                    {errors.product && <div className="invalid-feedback">{errors.product}</div>}
                  </div>

                  {selectedProductDetails && (
                    <div className="mb-3 p-3 bg-light rounded-3 small">
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-secondary">Available Stock:</span>
                        <span className={`fw-bold ${selectedProductDetails.quantity < 10 ? 'text-warning' : 'text-success'}`}>
                          {selectedProductDetails.quantity} units
                        </span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-secondary">Standard Retail Price:</span>
                        <span className="fw-semibold text-dark">${Number(selectedProductDetails.price).toFixed(2)}</span>
                      </div>
                    </div>
                  )}

                  <div className="row">
                    {/* Quantity */}
                    <div className="col-md-6 mb-3">
                      <label htmlFor="quantity" className="form-label small fw-semibold text-secondary">Sale Quantity *</label>
                      <input
                        type="number"
                        step="1"
                        className={`form-control rounded-2 ${errors.quantity ? 'is-invalid' : ''}`}
                        id="quantity"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="0"
                        disabled={isSubmitting || !selectedProductDetails}
                      />
                      {errors.quantity && <div className="invalid-feedback">{errors.quantity}</div>}
                    </div>

                    {/* Price */}
                    <div className="col-md-6 mb-3">
                      <label htmlFor="price" className="form-label small fw-semibold text-secondary">Sales Price ($) *</label>
                      <input
                        type="number"
                        step="0.01"
                        className={`form-control rounded-2 ${errors.price ? 'is-invalid' : ''}`}
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="0.00"
                        disabled={isSubmitting || !selectedProductDetails}
                      />
                      {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                    </div>
                  </div>

                  {/* Total Value Preview */}
                  {formData.quantity && formData.price && (
                    <div className="alert alert-light border rounded-3 p-2.5 small mb-0 d-flex justify-content-between">
                      <span className="text-secondary fw-semibold">Total Revenue:</span>
                      <span className="text-dark fw-bold">${(Number(formData.quantity) * Number(formData.price)).toFixed(2)}</span>
                    </div>
                  )}
                </>
              )}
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
                disabled={isSubmitting || products.length === 0 || loadingOptions || !selectedProductDetails}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Recording...
                  </>
                ) : (
                  'Record Sale'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SalesForm;
