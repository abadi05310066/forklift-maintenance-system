import type { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import DashboardPage from "../pages/Dashboard/DashboardPage";

import ForkliftsPage from "../pages/Forklifts/ForkliftsPage";
import AddForkliftPage from "../pages/Forklifts/AddForkliftPage";
import ForkliftDetailsPage from "../pages/Forklifts/ForkliftDetailsPage";

import WorkOrdersPage from "../pages/WorkOrders/WorkOrdersPage";
import WorkOrderDetailsPage from "../pages/WorkOrders/WorkOrderDetailsPage";

import LoginPage from "../pages/Login/LoginPage";

import type { AppLanguage } from "../theme/theme";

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
  const Protected = (page: ReactNode) =>
    isAuthenticated ? (
      <MainLayout
        language={language}
        setLanguage={setLanguage}
        onLogout={onLogout}
      >
        {page}
      </MainLayout>
    ) : (
      <Navigate to="/login" replace />
    );

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage
              language={language}
              onLogin={onLogin}
            />
          )
        }
      />

      <Route
        path="/"
        element={
          <Navigate
            to={
              isAuthenticated
                ? "/dashboard"
                : "/login"
            }
            replace
          />
        }
      />

      <Route
        path="/dashboard"
        element={Protected(
          <DashboardPage language={language} />
        )}
      />

      <Route
        path="/forklifts"
        element={Protected(<ForkliftsPage />)}
      />

      <Route
        path="/forklifts/add"
        element={Protected(<AddForkliftPage />)}
      />

      <Route
        path="/forklifts/:id"
        element={Protected(
          <ForkliftDetailsPage />
        )}
      />

      <Route
        path="/workorders"
        element={Protected(<WorkOrdersPage />)}
      />

      <Route
        path="/workorders/:id"
        element={Protected(
          <WorkOrderDetailsPage />
        )}
      />

      <Route
        path="*"
        element={
          <Navigate
            to={
              isAuthenticated
                ? "/dashboard"
                : "/login"
            }
            replace
          />
        }
      />
    </Routes>
  );
};

export default AppRoutes;