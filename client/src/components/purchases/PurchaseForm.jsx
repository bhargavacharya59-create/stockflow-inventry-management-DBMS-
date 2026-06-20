import { useState, useEffect } from 'react';
import { getProducts } from '../../api/productApi';
import { getSuppliers } from '../../api/supplierApi';

const PurchaseForm = ({ onSubmit, onClose, isSubmitting }) => {
  const [formData, setFormData] = useState({
    product: '',
    supplier: '',
    quantity: '',
    price: '',
  });

  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [prodRes, supRes] = await Promise.all([
          getProducts(),
          getSuppliers(),
        ]);
        if (prodRes && prodRes.success) setProducts(prodRes.data);
        if (supRes && supRes.success) setSuppliers(supRes.data);
      } catch (err) {
        console.error('Error fetching purchase form options:', err);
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
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.product) newErrors.product = 'Please select a product';
    if (!formData.supplier) newErrors.supplier = 'Please select a supplier';
    
    if (!formData.quantity) {
      newErrors.quantity = 'Quantity is required';
    } else if (Number(formData.quantity) <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    } else if (!Number.isInteger(Number(formData.quantity))) {
      newErrors.quantity = 'Quantity must be a whole number';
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
            <h5 className="modal-title fw-bold">Record New Purchase</h5>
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
                  {/* Product */}
                  <div className="mb-3">
                    <label htmlFor="product" className="form-label small fw-semibold text-secondary">Product *</label>
                    {products.length === 0 ? (
                      <div className="text-danger small mt-1">No products available. Please create a product first.</div>
                    ) : (
                      <select
                        className={`form-select rounded-2 ${errors.product ? 'is-invalid' : ''}`}
                        id="product"
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        disabled={isSubmitting}
                      >
                        <option value="">Select product to purchase</option>
                        {products.map((p) => (
                          <option key={p._id} value={p._id}>{p.name} (Current: {p.quantity})</option>
                        ))}
                      </select>
                    )}
                    {errors.product && <div className="invalid-feedback">{errors.product}</div>}
                  </div>

                  {/* Supplier */}
                  <div className="mb-3">
                    <label htmlFor="supplier" className="form-label small fw-semibold text-secondary">Supplier *</label>
                    {suppliers.length === 0 ? (
                      <div className="text-danger small mt-1">No suppliers available. Please register a supplier first.</div>
                    ) : (
                      <select
                        className={`form-select rounded-2 ${errors.supplier ? 'is-invalid' : ''}`}
                        id="supplier"
                        name="supplier"
                        value={formData.supplier}
                        onChange={handleChange}
                        disabled={isSubmitting}
                      >
                        <option value="">Select supplier</option>
                        {suppliers.map((s) => (
                          <option key={s._id} value={s._id}>{s.name}</option>
                        ))}
                      </select>
                    )}
                    {errors.supplier && <div className="invalid-feedback">{errors.supplier}</div>}
                  </div>

                  <div className="row">
                    {/* Quantity */}
                    <div className="col-md-6 mb-3">
                      <label htmlFor="quantity" className="form-label small fw-semibold text-secondary">Purchase Quantity *</label>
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

                    {/* Price */}
                    <div className="col-md-6 mb-3">
                      <label htmlFor="price" className="form-label small fw-semibold text-secondary">Unit Price ($) *</label>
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
                  </div>

                  {/* Total Cost Preview */}
                  {formData.quantity && formData.price && (
                    <div className="alert alert-light border rounded-3 p-2.5 small mb-0 d-flex justify-content-between">
                      <span className="text-secondary fw-semibold">Estimated Total Cost:</span>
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
                disabled={isSubmitting || products.length === 0 || suppliers.length === 0 || loadingOptions}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Recording...
                  </>
                ) : (
                  'Record Purchase'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PurchaseForm;
