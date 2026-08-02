import type { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import DashboardPage from "../modules/Dashboard/DashboardPage";
import MaintenanceListPage from "../modules/Maintenance/pages/MaintenanceListPage";
import ForkliftsPage from "../modules/Forklifts/ForkliftsPage";
import AddForkliftPage from "../modules/Forklifts/AddForkliftPage";
import ForkliftDetailsPage from "../modules/Forklifts/ForkliftDetailsPage";
import UsersPage from "../modules/Users/UsersPage";
import WorkOrdersPage from "../modules/WorkOrders/WorkOrdersPage";
import WorkOrderDetailsPage from "../modules/WorkOrders/WorkOrderDetailsPage";

import PreventiveMaintenancePage from "../modules/PreventiveMaintenance/PreventiveMaintenancePage";
import MaintenancePlanDetailsPage from "../modules/PreventiveMaintenance/MaintenancePlanDetailsPage";

import LoginPage from "../modules/Login/LoginPage";

import type { AppLanguage } from "../theme/theme";

type AppRoutesProps = {
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;

  isAuthenticated: boolean;

  onLogin: (
    username: string,
    password: string
  ) => Promise<void>;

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
  path="/users"
  element={Protected(<UsersPage />)}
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
  path="/maintenance"
  element={Protected(<MaintenanceListPage />)}
/>
      <Route
        path="/preventive-maintenance"
        element={Protected(
  <PreventiveMaintenancePage language={language} />
)}
      />

      <Route
        path="/preventive-maintenance/:id"
        element={Protected(
          <MaintenancePlanDetailsPage />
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