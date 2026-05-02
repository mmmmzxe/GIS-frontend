import AdminDashboard from "@/features/admin/components/AdminDashboard";
import AdminLoginCard from "@/features/admin/components/AdminLoginCard";
import { useAdminPageController } from "@/features/admin/hooks/useAdminPageController";

export default function AdminPage() {
  const {
    password,
    error,
    isCheckingSession,
    isAuthenticated,
    isLoggingIn,
    setPassword,
    handleLogin,
    handleLogout,
  } = useAdminPageController();

  if (isCheckingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <p className="text-sm text-muted-foreground">Checking admin session…</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AdminLoginCard
        password={password}
        error={error}
        isLoggingIn={isLoggingIn}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
      />
    );
  }

  return <AdminDashboard onLogout={() => void handleLogout()} />;
}