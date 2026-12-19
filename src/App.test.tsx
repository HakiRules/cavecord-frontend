import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import i18n from "i18next";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { authenticationApi } from "@/client/api";
import { ResponseError } from "@/client/runtime";
import App from "./App";

vi.mock("@/client/api", () => ({
  authMeQueryKey: ["auth", "me"],
  authenticationApi: {
    getMe: vi.fn(),
  },
}));

beforeEach(() => {
  vi.mocked(authenticationApi.getMe).mockReset();
  vi.mocked(authenticationApi.getMe).mockRejectedValue(
    new ResponseError(new Response(null, { status: 401 })),
  );
});

function renderApp(initialRoute = "/") {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <App />
        <CurrentPath />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

function CurrentPath() {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
}

describe("app routing", () => {
  it("redirects unauthenticated root requests to login", async () => {
    renderApp();

    expect(
      await screen.findByRole("heading", { name: "Login" }),
    ).toBeInTheDocument();
    expect(await screen.findByTestId("current-path")).toHaveTextContent(
      "/login",
    );
    expect(authenticationApi.getMe).toHaveBeenCalled();
  });

  it("shows the login page at the login route", () => {
    renderApp("/login");

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
    expect(authenticationApi.getMe).not.toHaveBeenCalled();
  });

  it("checks the session before rendering the home route", async () => {
    vi.mocked(authenticationApi.getMe).mockResolvedValue({
      id: "user-id",
      username: "caveuser",
    });
    renderApp("/home");

    expect(screen.getByText("Checking your session...")).toBeInTheDocument();
    await waitFor(() => {
      expect(authenticationApi.getMe).toHaveBeenCalledWith();
    });
    await waitFor(() => {
      expect(
        screen.queryByText("Checking your session..."),
      ).not.toBeInTheDocument();
    });
    expect(screen.getByTestId("current-path")).toHaveTextContent("/home");
  });

  it("redirects unauthenticated unknown routes to login", async () => {
    renderApp("/unknown");

    expect(
      await screen.findByRole("heading", { name: "Login" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Page not found" }),
    ).toBeNull();
  });

  it("shows unknown routes after successful authentication", async () => {
    vi.mocked(authenticationApi.getMe).mockResolvedValue({
      id: "user-id",
      username: "caveuser",
    });
    renderApp("/unknown");

    expect(
      await screen.findByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });

  it("does not render protected routes when session verification fails", async () => {
    vi.mocked(authenticationApi.getMe).mockRejectedValue(
      new Error("Network unavailable"),
    );
    renderApp("/home");

    expect(
      await screen.findByText(
        "Unable to verify your session. Check your connection and retry.",
      ),
    ).toBeInTheDocument();
  });

  it("keeps registration accessible without checking the session", () => {
    renderApp("/register");

    expect(authenticationApi.getMe).not.toHaveBeenCalled();
  });

  it("shows the login page in Spanish when Spanish is selected", async () => {
    await i18n.changeLanguage("es");
    renderApp("/login");

    expect(
      screen.getByRole("heading", { name: "Iniciar sesión" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de usuario")).toBeInTheDocument();
  });
});
