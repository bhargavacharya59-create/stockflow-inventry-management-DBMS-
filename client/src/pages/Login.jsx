import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MdInventory } from 'react-icons/md';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        toast.success(`Welcome back, ${result.data?.user?.name || result.user?.name || 'User'}!`);
        navigate('/dashboard');
      } else {
        toast.error(result.message || 'Login failed. Please verify your credentials.');
        setError(result.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'An unexpected error occurred. Please try again.');
      setError(err.response?.data?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark-gradient">
      <div className="card shadow-lg border-0 p-4 rounded-4" style={{ width: '400px', backdropFilter: 'blur(10px)' }}>
        <div className="card-body">
          {/* Logo & Header */}
          <div className="text-center mb-4">
            <div className="bg-primary text-white p-3 rounded-circle d-inline-flex mb-3 shadow">
              <MdInventory size={32} />
            </div>
            <h3 className="fw-bold text-dark">StockFlow</h3>
            <p className="text-muted small">Sign in to manage your inventory</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="alert alert-danger py-2 px-3 border-0 rounded-3 mb-3 text-center small shadow-sm" role="alert">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label small fw-semibold text-secondary">Email Address</label>
              <input
                type="email"
                id="email"
                className="form-control form-control-lg border border-light-subtle rounded-3 small"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-1">
                <label htmlFor="password" className="form-label small fw-semibold text-secondary mb-0">Password</label>
              </div>
              <input
                type="password"
                id="password"
                className="form-control form-control-lg border border-light-subtle rounded-3 small"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 rounded-3 mb-3 fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Signing In...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Navigation link */}
          <div className="text-center mt-3">
            <span className="text-muted small">Don't have an account? </span>
            <Link to="/register" className="text-primary fw-semibold small text-decoration-none hover-underline">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
