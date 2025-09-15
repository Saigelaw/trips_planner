import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';

// Define the User type to match the data from the login endpoint
interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  tokens: {
    access: string;
    refresh: string;
  };
}

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<'login' | 'signup' | 'dashboard'>('login');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for an existing token and user data on load
    const storedUser = localStorage.getItem('user');
    const storedTokens = localStorage.getItem('tokens');
    if (storedUser && storedTokens) {
      try {
        const parsedUser: User = JSON.parse(storedUser);
        const parsedTokens = JSON.parse(storedTokens);
        setUser({ ...parsedUser, tokens: parsedTokens });
        setIsAuthenticated(true);
        setCurrentPage('dashboard');
      } catch (e) {
        console.error('Failed to parse user data from localStorage', e);
        localStorage.clear();
      }
    }
  }, []);

  const handleLoginSuccess = (userData: User) => {
    const { tokens, ...userDetails } = userData;
    localStorage.setItem('user', JSON.stringify(userDetails));
    localStorage.setItem('tokens', JSON.stringify(tokens));
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = async () => {
    const tokens = localStorage.getItem('tokens');
    if (tokens) {
      const parsedTokens = JSON.parse(tokens);
      try {
        await fetch('http://127.0.0.1:8000/api/logout/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ refresh_token: parsedTokens.refresh }),
        });
      } catch (error) {
        console.error('Logout failed:', error);
      }
    }
    localStorage.clear();
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('login');
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {isAuthenticated ? (
        <Dashboard user={user!} onLogout={handleLogout} />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-screen">
          {currentPage === 'login' && <Login onLoginSuccess={handleLoginSuccess} onGoToSignup={() => setCurrentPage('signup')} />}
          {currentPage === 'signup' && <Signup onSignupSuccess={() => setCurrentPage('login')} onGoToLogin={() => setCurrentPage('login')} />}
        </div>
      )}
    </div>
  );
};

export default App;