import { createUser, validateUser, USER_STATUS } from '../types/user.js';
let users = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    status: 'active',
    createdAt: '2024-01-16T14:30:00Z',
    updatedAt: '2024-01-16T14:30:00Z'
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'moderator',
    status: 'inactive',
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-17T09:15:00Z'
  }
];

const createResponse = (success, data = null, error = null, message = null) => ({
  success,
  data,
  error,
  message
});

export class UserService {

  static async getAllUsers() {
    try {
     
      await new Promise(resolve => setTimeout(resolve, 300));
      
      return createResponse(true, [...users]);
    } catch (error) {
      console.error('Error fetching users:', error);
      return createResponse(false, null, 'Failed to retrieve users');
    }
  }


  static async getUserById(id) {
    try {
      if (!id || typeof id !== 'string') {
        return createResponse(false, null, 'Invalid user ID provided');
      }

      await new Promise(resolve => setTimeout(resolve, 200));

      const user = users.find(u => u.id === id);
      if (!user) {
        return createResponse(false, null, 'User not found');
      }

      return createResponse(true, { ...user });
    } catch (error) {
      console.error('Error fetching user:', error);
      return createResponse(false, null, 'Failed to retrieve user');
    }
  }


  static async createUser(userData) {
    try {
      
      const validation = validateUser(userData);
      if (!validation.isValid) {
        const errorMessage = Object.values(validation.errors)[0];
        return createResponse(false, null, errorMessage);
      }

      
      const existingUser = users.find(u => 
        u.email.toLowerCase() === userData.email.toLowerCase()
      );
      if (existingUser) {
        return createResponse(false, null, 'User with this email already exists');
      }

      await new Promise(resolve => setTimeout(resolve, 500));
      const newUser = createUser(userData);
      users.push(newUser);

      return createResponse(true, { ...newUser }, null, 'User created successfully');
    } catch (error) {
      console.error('Error creating user:', error);
      return createResponse(false, null, 'Failed to create user');
    }
  }


  static async updateUser(id, updates) {
    try {
      if (!id || typeof id !== 'string') {
        return createResponse(false, null, 'Invalid user ID provided');
      }

      const userIndex = users.findIndex(u => u.id === id);
      if (userIndex === -1) {
        return createResponse(false, null, 'User not found');
      }

     
      const updatedData = { ...users[userIndex], ...updates };
      const validation = validateUser(updatedData);
      if (!validation.isValid) {
        const errorMessage = Object.values(validation.errors)[0];
        return createResponse(false, null, errorMessage);
      }

    
      if (updates.email) {
        const existingUser = users.find(u => 
          u.id !== id && u.email.toLowerCase() === updates.email.toLowerCase()
        );
        if (existingUser) {
          return createResponse(false, null, 'Another user with this email already exists');
        }
      }

      await new Promise(resolve => setTimeout(resolve, 400));

    
      const updatedUser = {
        ...users[userIndex],
        ...updates,
        email: updates.email?.toLowerCase() || users[userIndex].email,
        name: updates.name?.trim() || users[userIndex].name,
        updatedAt: new Date().toISOString()
      };

      users[userIndex] = updatedUser;

      return createResponse(true, { ...updatedUser }, null, 'User updated successfully');
    } catch (error) {
      console.error('Error updating user:', error);
      return createResponse(false, null, 'Failed to update user');
    }
  }

  static async deleteUser(id) {
    try {
      if (!id || typeof id !== 'string') {
        return createResponse(false, null, 'Invalid user ID provided');
      }

      const userIndex = users.findIndex(u => u.id === id);
      if (userIndex === -1) {
        return createResponse(false, null, 'User not found');
      }

      await new Promise(resolve => setTimeout(resolve, 300));

      users.splice(userIndex, 1);

      return createResponse(true, null, null, 'User deleted successfully');
    } catch (error) {
      console.error('Error deleting user:', error);
      return createResponse(false, null, 'Failed to delete user');
    }
  }

  static async searchUsers(query) {
    try {
      if (!query || typeof query !== 'string') {
        return createResponse(false, null, 'Search query is required');
      }

      const searchTerm = query.toLowerCase().trim();
      if (searchTerm.length < 2) {
        return createResponse(false, null, 'Search query must be at least 2 characters long');
      }

      await new Promise(resolve => setTimeout(resolve, 250));

      const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
      );

      return createResponse(true, filteredUsers.map(user => ({ ...user })));
    } catch (error) {
      console.error('Error searching users:', error);
      return createResponse(false, null, 'Failed to search users');
    }
  }
}