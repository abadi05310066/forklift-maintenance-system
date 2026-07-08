import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import LoginPage from '../pages/Login/LoginPage';
import type { AppLanguage } from '../theme/theme';

type AppRoutesProps = {
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;
  isAuthenticated: boolean;
  onLogin: () => void;
  onLogout: () => void;
};

const AppRoutes = ({
  language,
  setLanguage,
  isAuthenticated,
  onLogin,
  onLogout,
}: AppRoutesProps) => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage language={language} onLogin={onLogin} />
          )
        }
      />
      <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? (
            <MainLayout
              language={language}
              setLanguage={setLanguage}
              onLogout={onLogout}
            >
              <DashboardPage language={language} />
            </MainLayout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
};

export default AppRoutes;
