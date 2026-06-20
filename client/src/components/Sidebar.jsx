import { NavLink } from 'react-router-dom';
import { 
  MdDashboard, 
  MdInventory, 
  MdPeople, 
  MdShoppingCart, 
  MdMonetizationOn, 
  MdExitToApp,
  MdClose
} from 'react-icons/md';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  return (
    <aside 
      className={`sidebar d-flex flex-column flex-shrink-0 p-3 text-white bg-dark ${isOpen ? 'show' : ''}`} 
      style={{ width: '260px', minHeight: '100vh' }}
    >
      {/* Brand logo & Mobile close button */}
      <div className="d-flex align-items-center justify-content-between mb-3 mb-md-0 me-md-auto text-white text-decoration-none w-100">
        <div className="d-flex align-items-center">
          <MdInventory className="text-primary me-2" size={30} />
          <span className="fs-4 fw-bold tracking-wide">Stock<span className="text-primary">Flow</span></span>
        </div>
        <button 
          onClick={onClose} 
          className="btn text-white p-1 d-lg-none border-0" 
          aria-label="Close sidebar"
        >
          <MdClose size={24} />
        </button>
      </div>
      
      <hr className="bg-secondary" />
      
      {/* Navigation Links */}
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <NavLink 
            to="/dashboard" 
            onClick={handleLinkClick}
            className={({ isActive }) => `nav-link d-flex align-items-center text-white gap-3 py-2 px-3 my-1 rounded transition-all ${isActive ? 'active bg-primary' : 'hover-bg-dark'}`}
          >
            <MdDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/products" 
            onClick={handleLinkClick}
            className={({ isActive }) => `nav-link d-flex align-items-center text-white gap-3 py-2 px-3 my-1 rounded transition-all ${isActive ? 'active bg-primary' : 'hover-bg-dark'}`}
          >
            <MdInventory size={20} />
            <span>Products</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/suppliers" 
            onClick={handleLinkClick}
            className={({ isActive }) => `nav-link d-flex align-items-center text-white gap-3 py-2 px-3 my-1 rounded transition-all ${isActive ? 'active bg-primary' : 'hover-bg-dark'}`}
          >
            <MdPeople size={20} />
            <span>Suppliers</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/purchases" 
            onClick={handleLinkClick}
            className={({ isActive }) => `nav-link d-flex align-items-center text-white gap-3 py-2 px-3 my-1 rounded transition-all ${isActive ? 'active bg-primary' : 'hover-bg-dark'}`}
          >
            <MdShoppingCart size={20} />
            <span>Purchases</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/sales" 
            onClick={handleLinkClick}
            className={({ isActive }) => `nav-link d-flex align-items-center text-white gap-3 py-2 px-3 my-1 rounded transition-all ${isActive ? 'active bg-primary' : 'hover-bg-dark'}`}
          >
            <MdMonetizationOn size={20} />
            <span>Sales</span>
          </NavLink>
        </li>
      </ul>
      
      <hr className="bg-secondary" />
      
      {/* Sign Out Button */}
      <div className="dropdown">
        <button 
          onClick={logout}
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2 transition-all"
        >
          <MdExitToApp size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
