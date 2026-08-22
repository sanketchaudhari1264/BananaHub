import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import './AdminLayout.css';

const navItems = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/market', icon: '💹', label: 'Market Rates' },
  { to: '/products', icon: '🌿', label: 'Products' },
  { to: '/receipt', icon: '🧾', label: 'Market Receipt' },
  { to: '/history', icon: '📅', label: 'Market History' },
  { to: '/settings', icon: '⚙️', label: 'Settings' },
];

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      <button type="button" className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle menu">☰</button>
      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar${sidebarOpen ? ' open' : ''}`}>
        <div className="sidebar-logo">
          <span>🍌</span>
          <div>
            <strong>BananaHub</strong>
            <small>Admin Panel</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="logout-button" onClick={handleLogout}>🚪 Logout</button>
      </aside>

      <section className="main-section">
        <header className="admin-header">
          <div className="admin-header__title">BananaHub Admin</div>
          <div className="admin-header__user">
            <span className="admin-avatar">A</span>
            <span>Admin</span>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </section>
    </div>
  );
}

export default AdminLayout;