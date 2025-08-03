import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Layout from './components/Layout';

const AppContent: React.FC = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const { user } = useAuth();

  if (user) {
    return <Layout />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {isLoginMode ? (
        <Login onSwitchToRegister={() => setIsLoginMode(false)} />
      ) : (
        <Register onSwitchToLogin={() => setIsLoginMode(true)} />
      )}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;