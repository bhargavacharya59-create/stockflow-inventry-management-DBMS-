import { useState, useEffect } from 'react';
import {
  getPurchases,
  createPurchase,
  deletePurchase
} from '../api/purchaseApi';
import PurchaseForm from '../components/purchases/PurchaseForm';
import {
  MdAdd,
  MdDelete,
  MdRefresh,
  MdShoppingCart,
  MdErrorOutline,
  MdCheckCircleOutline,
  MdCalendarToday
} from 'react-icons/md';
import { toast } from 'react-toastify';

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete Confirmation State
  const [purchaseToDelete, setPurchaseToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchPurchases = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getPurchases();
      if (res && res.success) {
        setPurchases(res.data);
      } else {
        setError('Failed to load purchase records');
      }
    } catch (err) {
      console.error('Error fetching purchases:', err);
      setError(err.response?.data?.message || 'Error connecting to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  const handleFormSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setError(null);
      const res = await createPurchase(formData);
      if (res && res.success) {
        toast.success('Purchase recorded successfully and stock updated!');
        fetchPurchases();
        setIsFormOpen(false);
      } else {
        toast.error('Failed to record purchase');
      }
    } catch (err) {
      console.error('Error recording purchase:', err);
      toast.error(err.response?.data?.message || 'Error saving purchase.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!purchaseToDelete) return;
    try {
      setIsDeleting(true);
      setError(null);
      const res = await deletePurchase(purchaseToDelete._id);
      if (res && res.success) {
        toast.success('Purchase record cancelled; product stock rolled back.');
        fetchPurchases();
        setPurchaseToDelete(null);
      } else {
        toast.error('Failed to delete purchase record');
      }
    } catch (err) {
      console.error('Error deleting purchase:', err);
      toast.error(err.response?.data?.message || 'Error deleting purchase.');
    } finally {
      setIsDeleting(false);
    }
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
          <h2 className="fw-bold text-dark mb-1">Purchases History</h2>
          <p className="text-secondary mb-0">Track stock replenishment purchases, suppliers, and incoming shipments.</p>
        </div>
        <div className="d-flex gap-2">
          <button
            onClick={fetchPurchases}
            className="btn btn-outline-secondary d-flex align-items-center justify-content-center p-2 rounded-2 shadow-sm"
            title="Refresh History"
          >
            <MdRefresh size={20} />
          </button>
          <button
            onClick={() => setIsFormOpen(true)}
            className="btn btn-dark d-flex align-items-center gap-2 rounded-2 px-3 py-2 fw-medium shadow-sm transition-all"
          >
            <MdAdd size={20} />
            Record Purchase
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger border-0 shadow-sm rounded-3 d-flex align-items-center mb-4 transition-all" role="alert">
          <MdErrorOutline size={22} className="me-2 text-danger" />
          <div className="fw-medium">{error}</div>
        </div>
      )}

      {/* Table Card / Content */}
      <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
        {loading ? (
          <div className="d-flex justify-content-center align-items-center py-5 my-5">
            <div className="spinner-border text-dark" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : purchases.length === 0 ? (
          <div className="card-body text-center py-5 my-3">
            <div className="bg-light d-inline-flex p-3 rounded-circle mb-3">
              <MdShoppingCart size={40} className="text-secondary" />
            </div>
            <h4 className="fw-bold text-dark mb-2">No Purchases Recorded</h4>
            <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px' }}>
              No inventory purchases have been logged yet. Tap below to log your first incoming shipment.
            </p>
            <button
              onClick={() => setIsFormOpen(true)}
              className="btn btn-dark rounded-2 px-4 py-2 fw-medium"
            >
              Record Your First Purchase
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-secondary small fw-bold text-uppercase border-bottom">
                <tr>
                  <th scope="col" className="ps-4 py-3">Purchase Date</th>
                  <th scope="col" className="py-3">Product Name</th>
                  <th scope="col" className="py-3">Supplier</th>
                  <th scope="col" className="py-3 text-end">Quantity</th>
                  <th scope="col" className="py-3 text-end">Unit Price</th>
                  <th scope="col" className="py-3 text-end">Total Price</th>
                  <th scope="col" className="py-3 ps-5">Recorded By</th>
                  <th scope="col" className="pe-4 py-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {purchases.map((purchase) => (
                  <tr key={purchase._id} className="border-bottom-0">
                    <td className="ps-4 py-3">
                      <span className="text-dark d-flex align-items-center gap-1.5 small">
                        <MdCalendarToday size={14} className="text-secondary" />
                        {new Date(purchase.purchaseDate).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </td>
                    <td className="py-3 fw-semibold text-dark">
                      {purchase.product?.name || <span className="text-danger small">Product Deleted</span>}
                    </td>
                    <td className="py-3 text-secondary">
                      {purchase.supplier?.name || <span className="text-danger small">Supplier Deleted</span>}
                    </td>
                    <td className="py-3 text-end fw-medium text-dark">
                      {purchase.quantity}
                    </td>
                    <td className="py-3 text-end text-secondary">
                      ${Number(purchase.price).toFixed(2)}
                    </td>
                    <td className="py-3 text-end fw-bold text-dark">
                      ${Number(purchase.totalPrice).toFixed(2)}
                    </td>
                    <td className="py-3 ps-5 text-secondary small">
                      {purchase.createdBy?.name || 'Unknown'}
                    </td>
                    <td className="pe-4 py-3 text-end">
                      <button
                        onClick={() => setPurchaseToDelete(purchase)}
                        className="btn btn-outline-danger btn-sm rounded-2 d-flex align-items-center justify-content-center p-2 border-0 hover-shadow transition-all mx-auto ms-auto"
                        title="Cancel Purchase & Rollback Stock"
                      >
                        <MdDelete size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Purchase Form Modal */}
      {isFormOpen && (
        <PurchaseForm
          onSubmit={handleFormSubmit}
          onClose={() => setIsFormOpen(false)}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Delete/Cancel Confirmation Modal */}
      {purchaseToDelete && (
        <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered" role="document" style={{ maxWidth: '450px' }}>
            <div className="modal-content border-0 shadow-lg rounded-3">
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold text-danger">Cancel Purchase Transaction</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setPurchaseToDelete(null)}
                  disabled={isDeleting}
                ></button>
              </div>
              <div className="modal-body py-3">
                <p className="text-secondary small mb-2">
                  You are cancelling the purchase of <strong className="text-dark">{purchaseToDelete.quantity}x {purchaseToDelete.product?.name}</strong> from <strong className="text-dark">{purchaseToDelete.supplier?.name}</strong>.
                </p>
                <div className="alert alert-warning border-0 rounded-3 py-2 px-3 small d-flex align-items-center mb-0">
                  <MdErrorOutline size={20} className="me-2 text-warning flex-shrink-0" />
                  <div>Cancelling this record will automatically **deduct** {purchaseToDelete.quantity} units from the product's active inventory.</div>
                </div>
              </div>
              <div className="modal-footer border-top-0 pt-0">
                <button
                  type="button"
                  className="btn btn-light rounded-2 px-3"
                  onClick={() => setPurchaseToDelete(null)}
                  disabled={isDeleting}
                >
                  Keep Record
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
                      Cancelling...
                    </>
                  ) : (
                    'Cancel & Rollback'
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

export default Purchases;
