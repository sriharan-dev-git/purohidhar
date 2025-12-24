import React from 'react';
import { NavLink } from 'react-router-dom';

export default function AdminNavbar({ onLogout, admin }) {
  return (
    <div className="bg-dark text-white vh-100" style={{ width: '250px' }} id="sidebar-wrapper">
      <div className="sidebar-heading text-center py-4">
        <h4 className="fw-bold text-warning">Admin Panel</h4>
        <small className="text-muted">{admin?.role === 'super_admin' ? 'Super Admin' : 'Admin'}</small>
      </div>
      
      <div className="list-group list-group-flush">
        <NavLink 
          to="/admin/dashboard" 
          className={({ isActive }) => 
            `list-group-item list-group-item-action bg-dark text-white border-0 ${isActive ? 'bg-warning text-dark' : ''}`
          }
        >
          <i className="bi bi-speedometer2 me-2"></i>
          Dashboard
        </NavLink>
        
        <NavLink 
          to="/admin/purohidhars" 
          className={({ isActive }) => 
            `list-group-item list-group-item-action bg-dark text-white border-0 ${isActive ? 'bg-warning text-dark' : ''}`
          }
        >
          <i className="bi bi-person-badge me-2"></i>
          Purohidhars
        </NavLink>
        
        <NavLink 
          to="/admin/rituals" 
          className={({ isActive }) => 
            `list-group-item list-group-item-action bg-dark text-white border-0 ${isActive ? 'bg-warning text-dark' : ''}`
          }
        >
          <i className="bi bi-book me-2"></i>
          Rituals
        </NavLink>
        
        <NavLink 
          to="/admin/bookings" 
          className={({ isActive }) => 
            `list-group-item list-group-item-action bg-dark text-white border-0 ${isActive ? 'bg-warning text-dark' : ''}`
          }
        >
          <i className="bi bi-calendar-check me-2"></i>
          Bookings
        </NavLink>
        
        <NavLink 
          to="/admin/users" 
          className={({ isActive }) => 
            `list-group-item list-group-item-action bg-dark text-white border-0 ${isActive ? 'bg-warning text-dark' : ''}`
          }
        >
          <i className="bi bi-people me-2"></i>
          Users
        </NavLink>
        
        <NavLink 
          to="/admin/payments" 
          className={({ isActive }) => 
            `list-group-item list-group-item-action bg-dark text-white border-0 ${isActive ? 'bg-warning text-dark' : ''}`
          }
        >
          <i className="bi bi-credit-card me-2"></i>
          Payments
        </NavLink>
        
        {admin?.role === 'super_admin' && (
          <NavLink 
            to="/admin/admins" 
            className={({ isActive }) => 
              `list-group-item list-group-item-action bg-dark text-white border-0 ${isActive ? 'bg-warning text-dark' : ''}`
            }
          >
            <i className="bi bi-shield-lock me-2"></i>
            Admins
          </NavLink>
        )}
        
        <button 
          className="list-group-item list-group-item-action bg-dark text-white border-0 mt-4"
          onClick={onLogout}
        >
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>
    </div>
  );
}