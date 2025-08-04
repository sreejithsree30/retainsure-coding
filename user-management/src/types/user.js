
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator'
};

export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive'
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUser = (userData) => {
  const errors = {};

  if (!userData.name || userData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long';
  }

  if (!userData.email || !validateEmail(userData.email)) {
    errors.email = 'Invalid email format';
  }

  if (!Object.values(USER_ROLES).includes(userData.role)) {
    errors.role = 'Invalid role specified';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};


export const createUser = (userData) => ({
  id: Math.random().toString(36).substr(2, 9),
  name: userData.name.trim(),
  email: userData.email.toLowerCase(),
  role: userData.role,
  status: userData.status || USER_STATUS.ACTIVE,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});