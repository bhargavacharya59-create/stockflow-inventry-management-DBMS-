import { useAuth } from '../context/AuthContext';
import { MdPerson, MdNotifications, MdMenu } from 'react-icons/md';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm px-4 py-2">
      <div className="container-fluid px-0">
        <div className="d-flex align-items-center">
          {/* Hamburger Menu Toggle (Mobile) */}
          <button 
            onClick={onToggleSidebar} 
            className="btn btn-light p-2 rounded-2 d-lg-none me-3 hover-scale border-0"
            aria-label="Toggle navigation menu"
          >
            <MdMenu size={22} className="text-secondary" />
          </button>
          
          {/* Left Side Header */}
          <span className="navbar-text fw-bold fs-5 text-dark p-0 m-0">
            Inventory Dashboard
          </span>
        </div>

        {/* Right Side Controls */}
        <div className="d-flex align-items-center gap-3 ms-auto">
          {/* Notifications */}
          <button className="btn btn-light position-relative p-2 rounded-circle hover-scale border-0">
            <MdNotifications size={20} className="text-secondary" />
            <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
              <span className="visually-hidden">New alerts</span>
            </span>
          </button>

          <div className="vr text-secondary my-1 d-none d-sm-block"></div>

          {/* User Profile */}
          <div className="d-flex align-items-center gap-2">
            <div className="bg-light p-2 rounded-circle d-flex align-items-center justify-content-center">
              <MdPerson size={22} className="text-primary" />
            </div>
            <div className="d-flex flex-column text-start d-none d-sm-flex">
              <span className="fw-semibold text-dark leading-none">{user?.name || 'User'}</span>
              <span className="badge bg-secondary text-capitalize" style={{ fontSize: '0.75rem', width: 'fit-content' }}>
                {user?.role || 'Staff'}
              </span>
            </div>
          </div>

          <div className="vr text-secondary my-1"></div>

          {/* Logout button */}
          <button onClick={logout} className="btn btn-sm btn-outline-secondary px-3 py-1.5 rounded hover-scale transition-all">
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
