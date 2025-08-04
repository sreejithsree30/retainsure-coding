import { useState, useEffect, useCallback } from 'react';
import { UserService } from '../services/userService.js';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await UserService.getAllUsers();
      if (response.success && response.data) {
        setUsers(response.data);
      } else {
        setError(response.error || 'Failed to load users');
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

 
  const createUser = useCallback(async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await UserService.createUser(userData);
      if (response.success) {
        await loadUsers(); 
        return true;
      } else {
        setError(response.error || 'Failed to create user');
        return false;
      }
    } catch (err) {
      console.error('error:', err);
      setError('error occurred');
      return false;
    } finally {
      setLoading(false);
    }
  }, [loadUsers]);

 
  const updateUser = useCallback(async (id, updates) => {
    setLoading(true);
    setError(null);

    try {
      const response = await UserService.updateUser(id, updates);
      if (response.success) {
        await loadUsers(); 
        return true;
      } else {
        setError(response.error || 'Failed to update user');
        return false;
      }
    } catch (err) {
      console.error('error:', err);
      setError('error occurred');
      return false;
    } finally {
      setLoading(false);
    }
  }, [loadUsers]);

  const deleteUser = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await UserService.deleteUser(id);
      if (response.success) {
        await loadUsers(); 
        return true;
      } else {
        setError(response.error || 'Failed to delete user');
        return false;
      }
    } catch (err) {
      console.error('error:', err);
      setError('error occurred');
      return false;
    } finally {
      setLoading(false);
    }
  }, [loadUsers]);

  const searchUsers = useCallback(async (query) => {
    setLoading(true);
    setError(null);

    try {
      const response = await UserService.searchUsers(query);
      if (response.success && response.data) {
        return response.data;
      } else {
        setError(response.error || 'Failed to search users');
        return [];
      }
    } catch (err) {
      console.error('error:', err);
      setError('error occurred');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return {
    users,
    loading,
    error,
    createUser,
    updateUser,
    deleteUser,
    searchUsers,
    refreshUsers: loadUsers
  };
};