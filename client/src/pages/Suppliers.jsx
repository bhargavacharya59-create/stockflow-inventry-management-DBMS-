import { useState, useEffect } from 'react';
import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier
} from '../api/supplierApi';
import SupplierForm from '../components/suppliers/SupplierForm';
import {
  MdAdd,
  MdEdit,
  MdDelete,
  MdSearch,
  MdRefresh,
  MdErrorOutline,
  MdCheckCircleOutline,
  MdPerson,
  MdEmail,
  MdPhone,
  MdLocationOn
} from 'react-icons/md';
import { toast } from 'react-toastify';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentSupplier, setCurrentSupplier] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete confirmation
  const [supplierToDelete, setSupplierToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchSuppliers = async (search = '') => {
    try {
      setLoading(true);
      setError(null);
      const res = await getSuppliers(search);
      if (res && res.success) {
        setSuppliers(res.data);
      } else {
        setError('Failed to load suppliers');
      }
    } catch (err) {
      console.error('Error fetching suppliers:', err);
      setError(err.response?.data?.message || 'Error connecting to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchSuppliers(searchTerm);
  };

  const handleSearchClear = () => {
    setSearchTerm('');
    fetchSuppliers('');
  };

  const handleFormSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setError(null);

      if (currentSupplier) {
        const res = await updateSupplier(currentSupplier._id, formData);
        if (res && res.success) {
          toast.success(`Supplier "${formData.name}" updated successfully!`);
          fetchSuppliers(searchTerm);
          setIsFormOpen(false);
        } else {
          toast.error('Failed to update supplier');
        }
      } else {
        const res = await createSupplier(formData);
        if (res && res.success) {
          toast.success(`Supplier "${formData.name}" registered successfully!`);
          fetchSuppliers(searchTerm);
          setIsFormOpen(false);
        } else {
          toast.error('Failed to register supplier');
        }
      }
    } catch (err) {
      console.error('Error saving supplier:', err);
      toast.error(err.response?.data?.message || 'Error saving supplier.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!supplierToDelete) return;
    try {
      setIsDeleting(true);
      setError(null);
      const res = await deleteSupplier(supplierToDelete._id);
      if (res && res.success) {
        toast.success(`Supplier "${supplierToDelete.name}" deleted successfully.`);
        fetchSuppliers(searchTerm);
        setSupplierToDelete(null);
      } else {
        toast.error('Failed to delete supplier');
      }
    } catch (err) {
      console.error('Error deleting supplier:', err);
      toast.error(err.response?.data?.message || 'Error deleting supplier.');
    } finally {
      setIsDeleting(false);
    }
  };

  const openAddModal = () => {
    setCurrentSupplier(null);
    setIsFormOpen(true);
  };

  const openEditModal = (supplier) => {
    setCurrentSupplier(supplier);
    setIsFormOpen(true);
  };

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
          <h2 className="fw-bold text-dark mb-1">Suppliers Management</h2>
          <p className="text-secondary mb-0">Manage partner profiles, contact info, and supplier catalogs.</p>
        </div>
        <button
          onClick={openAddModal}
          className="btn btn-dark d-flex align-items-center gap-2 rounded-2 px-3 py-2 fw-medium shadow-sm transition-all"
        >
          <MdAdd size={20} />
          Register Supplier
        </button>
      </div>

      {error && (
        <div className="alert alert-danger border-0 shadow-sm rounded-3 d-flex align-items-center mb-4 transition-all" role="alert">
          <MdErrorOutline size={22} className="me-2 text-danger" />
          <div className="fw-medium">{error}</div>
        </div>
      )}

      {/* Search Filter Card */}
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
                placeholder="Search by supplier name or contact person..."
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
          {(searchTerm || suppliers.length === 0) && (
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
        ) : suppliers.length === 0 ? (
          <div className="card-body text-center py-5 my-3">
            <div className="bg-light d-inline-flex p-3 rounded-circle mb-3">
              <MdPerson size={40} className="text-secondary" />
            </div>
            <h4 className="fw-bold text-dark mb-2">No Suppliers Found</h4>
            <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px' }}>
              {searchTerm
                ? `We couldn't find any suppliers matching "${searchTerm}".`
                : "You don't have any registered suppliers yet."
              }
            </p>
            {!searchTerm && (
              <button
                onClick={openAddModal}
                className="btn btn-dark rounded-2 px-4 py-2 fw-medium"
              >
                Register Your First Supplier
              </button>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-secondary small fw-bold text-uppercase border-bottom">
                <tr>
                  <th scope="col" className="ps-4 py-3">Supplier Info</th>
                  <th scope="col" className="py-3">Contact Person</th>
                  <th scope="col" className="py-3">Email & Phone</th>
                  <th scope="col" className="py-3">Address</th>
                  <th scope="col" className="py-3">Created By</th>
                  <th scope="col" className="pe-4 py-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map((supplier) => (
                  <tr key={supplier._id} className="border-bottom-0">
                    <td className="ps-4 py-3">
                      <div className="fw-semibold text-dark">{supplier.name}</div>
                    </td>
                    <td className="py-3">
                      <span className="text-dark d-flex align-items-center gap-1">
                        <MdPerson size={16} className="text-secondary" />
                        {supplier.contactPerson || <span className="text-muted small">Not specified</span>}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="d-flex flex-column small text-secondary">
                        <span className="d-flex align-items-center gap-1">
                          <MdEmail size={14} />
                          {supplier.email}
                        </span>
                        <span className="d-flex align-items-center gap-1 mt-1">
                          <MdPhone size={14} />
                          {supplier.phone}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-secondary small">
                      {supplier.address ? (
                        <span className="d-flex align-items-center gap-1" title={supplier.address}>
                          <MdLocationOn size={16} className="flex-shrink-0" />
                          <span className="text-truncate" style={{ maxWidth: '200px' }}>{supplier.address}</span>
                        </span>
                      ) : (
                        <span className="text-muted">No address</span>
                      )}
                    </td>
                    <td className="py-3 text-secondary small">
                      {supplier.createdBy?.name || 'Unknown'}
                    </td>
                    <td className="pe-4 py-3 text-end">
                      <div className="d-inline-flex gap-2">
                        <button
                          onClick={() => openEditModal(supplier)}
                          className="btn btn-outline-primary btn-sm rounded-2 d-flex align-items-center justify-content-center p-2 border-0 hover-shadow transition-all"
                          title="Edit Supplier"
                        >
                          <MdEdit size={16} />
                        </button>
                        <button
                          onClick={() => setSupplierToDelete(supplier)}
                          className="btn btn-outline-danger btn-sm rounded-2 d-flex align-items-center justify-content-center p-2 border-0 hover-shadow transition-all"
                          title="Delete Supplier"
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

      {/* Supplier Form Modal */}
      {isFormOpen && (
        <SupplierForm
          initialData={currentSupplier}
          onSubmit={handleFormSubmit}
          onClose={() => setIsFormOpen(false)}
          title={currentSupplier ? 'Edit Supplier' : 'Register New Supplier'}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Delete Confirmation Modal */}
      {supplierToDelete && (
        <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered" role="document" style={{ maxWidth: '400px' }}>
            <div className="modal-content border-0 shadow-lg rounded-3">
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold text-danger">Confirm Delete</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setSupplierToDelete(null)}
                  disabled={isDeleting}
                ></button>
              </div>
              <div className="modal-body py-3">
                <p className="mb-0 text-secondary">
                  Are you sure you want to delete supplier <strong className="text-dark">"{supplierToDelete.name}"</strong>?
                  <br />
                  This action is permanent and cannot be undone.
                </p>
              </div>
              <div className="modal-footer border-top-0 pt-0">
                <button
                  type="button"
                  className="btn btn-light rounded-2 px-3"
                  onClick={() => setSupplierToDelete(null)}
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
                    'Delete Supplier'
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

export default Suppliers;
