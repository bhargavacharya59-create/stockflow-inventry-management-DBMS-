import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MdInventory } from 'react-icons/md';
import { toast } from 'react-toastify';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Field validations
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return setError('Passwords do not match');
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return setError('Password must be at least 6 characters');
    }

    setIsSubmitting(true);

    try {
      const result = await register(name, email, password);
      if (result.success) {
        toast.success(`Account created successfully! Welcome, ${name}.`);
        navigate('/dashboard');
      } else {
        toast.error(result.message || 'Registration failed.');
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
      <div className="card shadow-lg border-0 p-4 rounded-4" style={{ width: '420px', backdropFilter: 'blur(10px)' }}>
        <div className="card-body">
          {/* Logo & Header */}
          <div className="text-center mb-4">
            <div className="bg-primary text-white p-3 rounded-circle d-inline-flex mb-3 shadow">
              <MdInventory size={32} />
            </div>
            <h3 className="fw-bold text-dark">Get Started</h3>
            <p className="text-muted small">Create an account to access StockFlow</p>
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
              <label htmlFor="name" className="form-label small fw-semibold text-secondary">Full Name</label>
              <input
                type="text"
                id="name"
                className="form-control form-control-lg border border-light-subtle rounded-3 small"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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

            <div className="row g-2 mb-4">
              <div className="col-6">
                <label htmlFor="password" className="form-label small fw-semibold text-secondary">Password</label>
                <input
                  type="password"
                  id="password"
                  className="form-control form-control-lg border border-light-subtle rounded-3 small"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="col-6">
                <label htmlFor="confirmPassword" className="form-label small fw-semibold text-secondary">Confirm</label>
                <input
                  type="password"
                  id="confirmPassword"
                  className="form-control form-control-lg border border-light-subtle rounded-3 small"
                  placeholder="Repeat"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 rounded-3 mb-3 fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Creating Account...</span>
                </>
              ) : (
                'Sign Up'
              )}
            </button>
          </form>

          {/* Navigation link */}
          <div className="text-center mt-3">
            <span className="text-muted small">Already have an account? </span>
            <Link to="/login" className="text-primary fw-semibold small text-decoration-none hover-underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
