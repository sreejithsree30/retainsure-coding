import React from 'react';
import { USER_ROLES } from '../types/user.js';
import './UserTable.css';

const UserTable = ({ users, onEdit, onDelete, loading }) => {
  const getRoleIcon = (role) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return '🛡️';
      case USER_ROLES.MODERATOR:
        return '⚖️';
      default:
        return '👤';
    }
  };

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return 'role-badge role-admin';
      case USER_ROLES.MODERATOR:
        return 'role-badge role-moderator';
      default:
        return 'role-badge role-user';
    }
  };

  const getStatusBadgeClass = (status) => {
    return status === 'active' 
      ? 'status-badge status-active' 
      : 'status-badge status-inactive';
  };

  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <p>No users found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-info">
                    <div className="user-name">{user.name}</div>
                    <div className="user-email">{user.email}</div>
                  </div>
                </td>
                <td>
                  <div className="role-cell">
                    <span className="role-icon">{getRoleIcon(user.role)}</span>
                    <span className={getRoleBadgeClass(user.role)}>
                      {user.role}
                    </span>
                  </div>
                </td>
                <td>
                  <span className={getStatusBadgeClass(user.status)}>
                    {user.status}
                  </span>
                </td>
                <td className="date-cell">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => onEdit(user)}
                      className="action-btn edit-btn"
                      title="Edit user"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => onDelete(user)}
                      className="action-btn delete-btn"
                      title="Delete user"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;