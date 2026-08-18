import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const DUMMY_USER = {
  uid: 'dummy-user-seruna-123',
  email: 'pengantin@seruna.com',
  displayName: 'Pengantin Seruna'
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('seruna_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DUMMY_USER;
      }
    }
    return DUMMY_USER;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('seruna_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('seruna_user');
    }
  }, [user]);

  const loginWithDummy = (email = 'pengantin@seruna.com') => {
    const displayName = email && email.includes('@') ? email.split('@')[0] : 'Pengantin Seruna';
    const newUser = {
      uid: 'dummy-user-seruna-123',
      email: email || 'pengantin@seruna.com',
      displayName: displayName.charAt(0).toUpperCase() + displayName.slice(1)
    };
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('seruna_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout, loginWithDummy }}>
      {children}
    </AuthContext.Provider>
  );
}
