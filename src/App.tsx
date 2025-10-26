import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { LoginPage } from "./page/LoginPage";
import { RegisterPage } from "./page/RegisterPage";
import { DashboardPage } from "./page/DashboardPage";
import { MastersPage } from "./page/MastersPage";
import { CountriesCurrenciesPage } from "./page/CountriesCurrenciesPage";
import { GlobalSettingsPage } from "./page/GlobalSettingsPage";
import { UsersManagementPage } from "./page/UsersManagementPage";
import { ReportsPage } from "./page/ReportsPage";
import { AgenciesPage } from "./page/AgenciesPage";
import { UsersPage } from "./page/UsersPage";
import { SubscriptionsPage } from "./page/SubscriptionsPage";
import { ServicesPage } from "./page/ServicesPage";
import { CommissionsPage } from "./page/CommissionsPage";
import { CashierPage } from "./page/CashierPage";
import { TransactionsPage } from "./page/TransactionsPage";
import { TransfersPage } from "./page/TransfersPage";
import { SettingsPage } from "./page/SettingsPage";
import { ThemeProvider } from "./components/theme-provider";
import { AuthProvider } from "./contexts/AuthContext";

function App() {
  return (
    <>
      <Router>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <AuthProvider>
            <Routes>
              <Route path="/" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/masters" element={<MastersPage />} />
              <Route
                path="/countries-currencies"
                element={<CountriesCurrenciesPage />}
              />
              <Route path="/global-settings" element={<GlobalSettingsPage />} />
              <Route
                path="/users-management"
                element={<UsersManagementPage />}
              />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/agencies" element={<AgenciesPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/subscriptions" element={<SubscriptionsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/commissions" element={<CommissionsPage />} />
              <Route path="/cashier" element={<CashierPage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
              <Route path="/transfers" element={<TransfersPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AuthProvider>
        </ThemeProvider>
      </Router>
    </>
  );
}

export default App;
