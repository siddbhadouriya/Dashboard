import { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom'; 

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const login = (username, password) => {
    if(password === 'test123') {
      const mockToken = 'mock-jwt-token';
      setToken(mockToken);
      localStorage.setItem('token', mockToken);
      navigate('/dashboard');
      return true;
    }
    return false;
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
