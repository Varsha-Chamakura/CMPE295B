import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import ClientHome from "./pages/ClientHome";
import ClientGoals from "./pages/ClientGoals";
import SessionSummary from "./pages/SessionSummary";
import SessionsList from "./pages/SessionsList";
import CoachDashboard from "./pages/CoachDashboard";

function MobileBottomNav() {
  const { pathname } = useLocation();
  const links = [
    { to: "/home", label: "Home", icon: "🏠" },
    { to: "/goals", label: "Goals", icon: "🎯" },
    { to: "/sessions", label: "Sessions", icon: "📋" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex z-50">
      {links.map((l) => (
        <a
          key={l.to}
          href={l.to}
          className={`flex-1 flex flex-col items-center py-2 gap-0.5 text-xs transition-colors ${
            pathname === l.to ? "text-blue-500" : "text-gray-400"
          }`}
        >
          <span className="text-lg leading-none">{l.icon}</span>
          {l.label}
        </a>
      ))}
    </nav>
  );
}

function ProtectedLayout({ children, requireRole }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (requireRole && user.role !== requireRole) {
    return <Navigate to={user.role === "coach" ? "/coach" : "/home"} replace />;
  }
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto pb-16 md:pb-0">{children}</main>
      </div>
      {user.role === "client" && <MobileBottomNav />}
    </div>
  );
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to={user.role === "coach" ? "/coach" : "/home"} replace />
          ) : (
            <Login />
          )
        }
      />
      <Route
        path="/home"
        element={
          <ProtectedLayout requireRole="client">
            <ClientHome />
          </ProtectedLayout>
        }
      />
      <Route
        path="/goals"
        element={
          <ProtectedLayout requireRole="client">
            <ClientGoals />
          </ProtectedLayout>
        }
      />
      <Route
        path="/sessions"
        element={
          <ProtectedLayout requireRole="client">
            <SessionsList />
          </ProtectedLayout>
        }
      />
      <Route
        path="/session/:sessionId"
        element={
          <ProtectedLayout>
            <SessionSummary />
          </ProtectedLayout>
        }
      />
      <Route
        path="/coach"
        element={
          <ProtectedLayout requireRole="coach">
            <CoachDashboard />
          </ProtectedLayout>
        }
      />
      <Route
        path="/"
        element={
          user ? (
            <Navigate to={user.role === "coach" ? "/coach" : "/home"} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
