import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock users for demonstration
  const mockUsers = [
    {
      id: 1,
      email: 'admin@agri.go',
      password: 'admin123',
      name: 'Admin User',
      role: 'admin',
      avatar: '👑'
    },
    {
      id: 2,
      email: 'farmer@agri.go',
      password: 'farmer123',
      name: 'Rajesh Kumar',
      role: 'farmer',
      location: 'Punjab',
      farmSize: '5 acres',
      avatar: '👨‍🌾'
    },
    {
      id: 3,
      email: 'expert@agri.go',
      password: 'expert123',
      name: 'Dr. Priya Sharma',
      role: 'expert',
      specialization: 'Crop Science',
      experience: '10 years',
      avatar: '👩‍🔬'
    },
    {
      id: 4,
      email: 'public@agri.go',
      password: 'public123',
      name: 'John Doe',
      role: 'public',
      avatar: '👤'
    }
  ];

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('agriUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      const userData = { ...foundUser };
      delete userData.password; // Don't store password in state
      setUser(userData);
      localStorage.setItem('agriUser', JSON.stringify(userData));
      return { success: true };
    } else {
      return { success: false, error: 'Invalid email or password' };
    }
  };

  const register = async (userData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      return { success: false, error: 'User already exists' };
    }

    // Create new user
    const newUser = {
      id: mockUsers.length + 1,
      ...userData,
      role: userData.role || 'public',
      avatar: getRoleAvatar(userData.role || 'public')
    };

    mockUsers.push(newUser);
    const userDataToStore = { ...newUser };
    delete userDataToStore.password;
    setUser(userDataToStore);
    localStorage.setItem('agriUser', JSON.stringify(userDataToStore));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('agriUser');
  };

  const getRoleAvatar = (role) => {
    const avatars = {
      admin: '👑',
      farmer: '👨‍🌾',
      expert: '👩‍🔬',
      public: '👤'
    };
    return avatars[role] || '👤';
  };

  const forgotPassword = async (email) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const userExists = mockUsers.find(u => u.email === email);
    if (userExists) {
      // In a real app, this would send an email with reset link
      console.log(`Password reset email sent to: ${email}`);
      return { success: true, message: 'Password reset instructions sent to your email' };
    } else {
      return { success: false, error: 'No account found with this email address' };
    }
  };

  const resetPassword = async (email, resetCode, newPassword) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const userIndex = mockUsers.findIndex(u => u.email === email);
    if (userIndex !== -1) {
      // In a real app, verify reset code first
      mockUsers[userIndex].password = newPassword;
      return { success: true, message: 'Password reset successfully' };
    } else {
      return { success: false, error: 'Invalid reset request' };
    }
  };

  const hasPermission = (permission) => {
    if (!user) return false;

    const rolePermissions = {
      admin: ['manage_content', 'manage_users', 'view_all', 'create_content', 'answer_questions'],
      farmer: ['access_resources', 'ask_questions', 'view_weather', 'view_crops'],
      expert: ['create_content', 'answer_questions', 'view_all', 'provide_guidance'],
      public: ['view_content', 'ask_questions', 'explore']
    };

    return rolePermissions[user.role]?.includes(permission) || false;
  };

  const value = {
    user,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    hasPermission,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};