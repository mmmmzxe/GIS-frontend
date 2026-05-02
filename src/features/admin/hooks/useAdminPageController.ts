import { useState } from "react";
import { ApiError } from "@/lib/custom-fetch";
import {
  useAdminLogin,
  useAdminLogout,
  useAdminSession,
} from "@/features/admin/api/useAdminSession";

function getLoginErrorMessage(error: unknown) {
  if (error instanceof ApiError && error.status === 401) {
    return "Invalid password";
  }

  return "Login failed. Please try again.";
}

export function useAdminPageController() {
  const { data: session, isLoading: isCheckingSession } = useAdminSession();
  const loginMutation = useAdminLogin();
  const logoutMutation = useAdminLogout();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isAuthenticated = session?.isAuthenticated ?? false;

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    try {
      await loginMutation.mutateAsync(password);
      setPassword("");
    } catch (loginError) {
      setError(getLoginErrorMessage(loginError));
    }
  };

  const handleLogout = async () => {
    await logoutMutation.mutateAsync().catch(() => {});
  };

  return {
    password,
    error,
    isCheckingSession,
    isAuthenticated,
    isLoggingIn: loginMutation.isPending,
    setPassword,
    handleLogin,
    handleLogout,
  };
}