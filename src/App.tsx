import { useQuery } from "@tanstack/react-query";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { authMeQueryKey, authenticationApi } from "@/client/api";
import { ResponseError } from "@/client/runtime";
import { Button } from "@/components/ui/button";
import LoginPage from "./pages/login/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/register/RegisterPage";
import HomePage from "./pages/home/HomePage";

function RequireAuth() {
  const { t } = useTranslation();
  const { error, isError, isFetching, isPending, refetch } = useQuery({
    queryKey: authMeQueryKey,
    queryFn: () => authenticationApi.getMe(),
    retry: false,
  });

  if (isPending || isFetching) {
    return (
      <main className="tw:flex tw:min-h-[100dvh] tw:items-center tw:justify-center">
        <p role="status">{t("auth.checkingSession")}</p>
      </main>
    );
  }

  if (
    isError &&
    error instanceof ResponseError &&
    error.response.status === 401
  ) {
    return <Navigate to="/login" replace />;
  }

  if (isError) {
    return (
      <main className="tw:flex tw:min-h-[100dvh] tw:flex-col tw:items-center tw:justify-center tw:gap-4">
        <p role="alert">{t("auth.sessionCheckFailed")}</p>
        <Button type="button" onClick={() => void refetch()}>
          {t("auth.retry")}
        </Button>
      </main>
    );
  }

  return <Outlet />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<RequireAuth />}>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
