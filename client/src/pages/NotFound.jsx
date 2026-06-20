import { Link } from 'react-router-dom';
import { MdErrorOutline } from 'react-icons/md';

const NotFound = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light text-center px-3">
      <MdErrorOutline className="text-danger mb-3" size={72} />
      <h1 className="display-4 fw-bold text-dark">404</h1>
      <h3 className="fw-semibold text-secondary mb-3">Page Not Found</h3>
      <p className="text-muted mb-4" style={{ maxWidth: '460px' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/dashboard" className="btn btn-primary btn-lg rounded-3 px-4 shadow-sm fw-semibold">
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
