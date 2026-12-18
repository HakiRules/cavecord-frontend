import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import LoginPage from "./LoginPage";

afterEach(() => {
  vi.restoreAllMocks();
});

function renderLoginPage() {
  return render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  );
}

describe("login form", () => {
  it("logs values after successful validation", async () => {
    const user = userEvent.setup();
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    renderLoginPage();

    await user.type(screen.getByLabelText("Username"), "caveuser");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(log).toHaveBeenCalledWith("Login form submitted:", {
      username: "caveuser",
      password: "password123",
    });
  });

  it("shows validation errors and does not log invalid values", async () => {
    const user = userEvent.setup();
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    renderLoginPage();

    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(screen.getAllByRole("alert")).toHaveLength(2);
    expect(log).not.toHaveBeenCalled();
  });
});
