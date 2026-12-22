import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { authenticationApi } from "@/client/api";
import LoginPage from "./LoginPage";

vi.mock("@/client/api", () => ({
  authMeQueryKey: ["auth", "me"],
  authenticationApi: {
    login: vi.fn(),
    getMe: vi.fn(),
  },
}));

vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}));

afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  vi.mocked(authenticationApi.login).mockReset();
  vi.mocked(authenticationApi.getMe).mockReset();
  vi.mocked(authenticationApi.getMe).mockResolvedValue({
    id: "user-id",
    username: "caveuser",
  });
});

function renderLoginPage() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/login"]}>
        <LoginPage />
        <CurrentPath />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

function CurrentPath() {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
}

describe("login form", () => {
  it("calls the login API and navigates home after success", async () => {
    const user = userEvent.setup();
    vi.mocked(authenticationApi.login).mockResolvedValue({
      id: "user-id",
      username: "caveuser",
    });
    renderLoginPage();

    await user.type(screen.getByLabelText("Username"), "caveuser");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(authenticationApi.login).toHaveBeenCalledWith({
        loginRequest: {
          username: "caveuser",
          password: "password123",
        },
      });
    });
    await waitFor(() => {
      expect(screen.getByTestId("current-path")).toHaveTextContent("/home");
    });
  });

  it("shows a toast when the login API fails", async () => {
    const user = userEvent.setup();
    vi.mocked(authenticationApi.login).mockRejectedValue(
      new Error("Unauthorized"),
    );
    renderLoginPage();

    await user.type(screen.getByLabelText("Username"), "caveuser");
    await user.type(screen.getByLabelText("Password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ description: expect.any(String) }),
      );
    });
    expect(screen.getByTestId("current-path")).toHaveTextContent("/login");
  });

  it("shows validation errors and does not call the API for invalid values", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(screen.getAllByRole("alert")).toHaveLength(2);
    expect(authenticationApi.login).not.toHaveBeenCalled();
  });

  it("keeps the password toggle available after the field loses focus", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    const passwordInput = screen.getByLabelText("Password");
    await user.type(passwordInput, "password123");

    const showPasswordButton = screen.getByRole("button", {
      name: "Show password",
    });
    await user.click(showPasswordButton);

    expect(passwordInput).toHaveAttribute("type", "text");
    const hidePasswordButton = screen.getByRole("button", {
      name: "Hide password",
    });
    expect(hidePasswordButton).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByLabelText("Username"));

    expect(hidePasswordButton).toBeVisible();
    await user.click(hidePasswordButton);
    expect(passwordInput).toHaveAttribute("type", "password");
    expect(
      screen.getByRole("button", { name: "Show password" }),
    ).toHaveAttribute("aria-pressed", "false");
  });
});
