import { useState, useEffect } from 'react';
import { 
  getProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../api/productApi';
import ProductForm from '../components/products/ProductForm';
import { 
  MdAdd, 
  MdEdit, 
  MdDelete, 
  MdSearch, 
  MdRefresh, 
  MdWarning, 
  MdErrorOutline, 
  MdCheckCircleOutline 
} from 'react-icons/md';
import { toast } from 'react-toastify';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null); // null for Add, object for Edit
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Delete confirmation state
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch all products
  const fetchProducts = async (search = '') => {
    try {
      setLoading(true);
      setError(null);
      const res = await getProducts(search);
      if (res && res.success) {
        setProducts(res.data);
      } else {
        setError('Failed to load products');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.response?.data?.message || 'Error connecting to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchProducts();
  }, []);

  // Handle Search
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts(searchTerm);
  };

  const handleSearchClear = () => {
    setSearchTerm('');
    fetchProducts('');
  };

  // Form submit (Create or Update)
  const handleFormSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setError(null);

      if (currentProduct) {
        // Edit flow
        const res = await updateProduct(currentProduct._id, formData);
        if (res && res.success) {
          toast.success(`Product "${formData.name}" updated successfully!`);
          fetchProducts(searchTerm);
          setIsFormOpen(false);
        } else {
          toast.error('Failed to update product');
        }
      } else {
        // Add flow
        const res = await createProduct(formData);
        if (res && res.success) {
          toast.success(`Product "${formData.name}" added successfully!`);
          fetchProducts(searchTerm);
          setIsFormOpen(false);
        } else {
          toast.error('Failed to create product');
        }
      }
    } catch (err) {
      console.error('Error saving product:', err);
      toast.error(err.response?.data?.message || 'Error saving product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete product
  const handleDeleteConfirm = async () => {
    if (!productToDelete) return;
    try {
      setIsDeleting(true);
      setError(null);
      const res = await deleteProduct(productToDelete._id);
      if (res && res.success) {
        toast.success(`Product "${productToDelete.name}" deleted successfully.`);
        fetchProducts(searchTerm);
        setProductToDelete(null);
      } else {
        toast.error('Failed to delete product');
      }
    } catch (err) {
      console.error('Error deleting product:', err);
      toast.error(err.response?.data?.message || 'Error deleting product.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Helper for stock badges
  const getStockBadge = (quantity) => {
    if (quantity === 0) {
      return <span className="badge bg-danger rounded-pill px-2.5 py-1.5 fw-medium">Out of Stock</span>;
    }
    if (quantity < 10) {
      return (
        <span className="badge bg-warning text-dark rounded-pill px-2.5 py-1.5 fw-medium">
          <MdWarning size={14} className="me-1 align-text-bottom" />
          Low Stock ({quantity})
        </span>
      );
    }
    return <span className="badge bg-success rounded-pill px-2.5 py-1.5 fw-medium">In Stock ({quantity})</span>;
  };

  const openAddModal = () => {
    setCurrentProduct(null);
    setIsFormOpen(true);
  };

  const openEditModal = (product) => {
    setCurrentProduct(product);
    setIsFormOpen(true);
  };

  // Clear alerts after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div className="py-2">
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Products Management</h2>
          <p className="text-secondary mb-0">View, add, update, and manage your inventory products.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="btn btn-dark d-flex align-items-center gap-2 rounded-2 px-3 py-2 fw-medium shadow-sm transition-all"
        >
          <MdAdd size={20} />
          Add Product
        </button>
      </div>

      {error && (
        <div className="alert alert-danger border-0 shadow-sm rounded-3 d-flex align-items-center mb-4 transition-all" role="alert">
          <MdErrorOutline size={22} className="me-2 text-danger" />
          <div className="fw-medium">{error}</div>
        </div>
      )}

      {/* Search & Actions Card */}
      <div className="card border-0 shadow-sm rounded-3 p-3 mb-4">
        <form onSubmit={handleSearchSubmit} className="row g-2 align-items-center">
          <div className="col-12 col-md-6 col-lg-5">
            <div className="input-group">
              <span className="input-group-text bg-light border-0 rounded-start-2 text-secondary">
                <MdSearch size={20} />
              </span>
              <input
                type="text"
                className="form-control bg-light border-0 rounded-end-2 py-2"
                placeholder="Search by product name or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-3 col-lg-2">
            <button type="submit" className="btn btn-secondary w-100 rounded-2 py-2 fw-medium">
              Search
            </button>
          </div>
          {(searchTerm || products.length === 0) && (
            <div className="col-6 col-md-3 col-lg-2">
              <button 
                type="button" 
                onClick={handleSearchClear}
                className="btn btn-outline-secondary w-100 rounded-2 py-2 fw-medium d-flex align-items-center justify-content-center gap-1"
              >
                <MdRefresh size={18} />
                Reset
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Table Card / Content */}
      <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
        {loading ? (
          <div className="d-flex justify-content-center align-items-center py-5 my-5">
            <div className="spinner-border text-dark" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="card-body text-center py-5 my-3">
            <div className="bg-light d-inline-flex p-3 rounded-circle mb-3">
              <MdErrorOutline size={40} className="text-secondary" />
            </div>
            <h4 className="fw-bold text-dark mb-2">No Products Found</h4>
            <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px' }}>
              {searchTerm 
                ? `We couldn't find any products matching "${searchTerm}". Try adjusting your keywords.` 
                : "Your inventory is currently empty. Get started by adding your first product details."
              }
            </p>
            {!searchTerm && (
              <button 
                onClick={openAddModal}
                className="btn btn-dark rounded-2 px-4 py-2 fw-medium"
              >
                Add Your First Product
              </button>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-secondary small fw-bold text-uppercase border-bottom">
                <tr>
                  <th scope="col" className="ps-4 py-3">Product Name</th>
                  <th scope="col" className="py-3">Category</th>
                  <th scope="col" className="py-3">Price</th>
                  <th scope="col" className="py-3">Quantity Status</th>
                  <th scope="col" className="py-3">Supplier</th>
                  <th scope="col" className="py-3">Added By</th>
                  <th scope="col" className="pe-4 py-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-bottom-0">
                    <td className="ps-4 py-3">
                      <div className="fw-semibold text-dark">{product.name}</div>
                      {product.description && (
                        <div className="text-muted small text-truncate" style={{ maxWidth: '250px' }}>
                          {product.description}
                        </div>
                      )}
                    </td>
                    <td className="py-3">
                      <span className="badge bg-light text-dark border rounded-pill px-2.5 py-1 fw-normal">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-3 fw-medium text-dark">
                      ${Number(product.price).toFixed(2)}
                    </td>
                    <td className="py-3">
                      {getStockBadge(product.quantity)}
                    </td>
                    <td className="py-3 text-secondary">
                      {product.supplier?.name || product.supplier || 'Unknown'}
                    </td>
                    <td className="py-3 text-secondary small">
                      {product.createdBy?.name || 'Unknown'}
                    </td>
                    <td className="pe-4 py-3 text-end">
                      <div className="d-inline-flex gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="btn btn-outline-primary btn-sm rounded-2 d-flex align-items-center justify-content-center p-2 border-0 hover-shadow transition-all"
                          title="Edit Product"
                        >
                          <MdEdit size={16} />
                        </button>
                        <button
                          onClick={() => setProductToDelete(product)}
                          className="btn btn-outline-danger btn-sm rounded-2 d-flex align-items-center justify-content-center p-2 border-0 hover-shadow transition-all"
                          title="Delete Product"
                        >
                          <MdDelete size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      {isFormOpen && (
        <ProductForm
          initialData={currentProduct}
          onSubmit={handleFormSubmit}
          onClose={() => setIsFormOpen(false)}
          title={currentProduct ? 'Edit Product' : 'Add New Product'}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered" role="document" style={{ maxWidth: '400px' }}>
            <div className="modal-content border-0 shadow-lg rounded-3">
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold text-danger">Confirm Delete</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  aria-label="Close" 
                  onClick={() => setProductToDelete(null)}
                  disabled={isDeleting}
                ></button>
              </div>
              <div className="modal-body py-3">
                <p className="mb-0 text-secondary">
                  Are you sure you want to delete product <strong className="text-dark">"{productToDelete.name}"</strong>?
                  <br />
                  This action is permanent and cannot be undone.
                </p>
              </div>
              <div className="modal-footer border-top-0 pt-0">
                <button
                  type="button"
                  className="btn btn-light rounded-2 px-3"
                  onClick={() => setProductToDelete(null)}
                  disabled={isDeleting}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger rounded-2 px-3 d-flex align-items-center"
                  onClick={handleDeleteConfirm}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Deleting...
                    </>
                  ) : (
                    'Delete Product'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
