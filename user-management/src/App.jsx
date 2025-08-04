import React, { useState } from 'react';
import { useUsers} from "./hooks/useUsers.jsx"
import UserTable from './components/UserTable.jsx';
import UserForm from './components/UserForm.jsx';
import SearchBar from './components/SearchBar.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import ErrorAlert from './components/ErrorAlert.jsx';
import './App.css';

function App() {
  const {
    users,
    loading,
    error,
    createUser,
    updateUser,
    deleteUser,
    searchUsers,
    refreshUsers
  } = useUsers();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [searchResults, setSearchResults] = useState(null);

  const displayUsers = searchResults || users;

  const handleSearch = async (query) => {
    const results = await searchUsers(query);
    setSearchResults(results);
  };

  const handleClearSearch = () => {
    setSearchResults(null);
  };

  const handleDeleteConfirm = async () => {
    if (userToDelete) {
      await deleteUser(userToDelete.id);
      setUserToDelete(null);
    }
  };

  const dismissError = () => {
    refreshUsers();
  };

  return (
    <div className="app">
      <div className="container">
    
        <div className="header">
          <div className="header-content">
            <div className="header-text">
              <h1>User Management</h1>
              <p>Manage system users and their permissions</p>
            </div>
            <div className="header-actions">
              <button
                onClick={refreshUsers}
                disabled={loading}
                className="btn-secondary refresh-btn"
              >
                <span className={`refresh-icon ${loading ? 'spinning' : ''}`}>🔄</span>
                Refresh
              </button>
              <button
                onClick={() => setShowCreateForm(true)}
                className="btn-primary"
              >
                <span className="plus-icon">+</span>
                Add User
              </button>
            </div>
          </div>

          <div className="search-section">
            <SearchBar onSearch={handleSearch} onClearSearch={handleClearSearch} />
          </div>
        </div>
        {error && (
          <ErrorAlert message={error} onDismiss={dismissError} />
        )}

       
        {searchResults && (
          <div className="results-info">
            Found {searchResults.length} user{searchResults.length !== 1 ? 's' : ''}
          </div>
        )}

    
        <UserTable
          users={displayUsers}
          onEdit={setEditingUser}
          onDelete={setUserToDelete}
          loading={loading}
        />

     
        {showCreateForm && (
          <UserForm
            onSubmit={createUser}
            onCancel={() => setShowCreateForm(false)}
            isLoading={loading}
          />
        )}

     
        {editingUser && (
          <UserForm
            user={editingUser}
            onSubmit={(data) => updateUser(editingUser.id, data)}
            onCancel={() => setEditingUser(null)}
            isLoading={loading}
          />
        )}


        {userToDelete && (
          <ConfirmDialog
            title="Delete User"
            message={`Are you sure you want to delete ${userToDelete.name}? This action cannot be undone.`}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setUserToDelete(null)}
            isLoading={loading}
          />
        )}
      </div>
    </div>
  );
}

export default App;