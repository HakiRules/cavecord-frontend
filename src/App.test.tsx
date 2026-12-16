import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

function renderApp(initialRoute = "/") {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>,
  );
}

describe("app routing", () => {
  it("shows the home page at the root route", () => {
    renderApp();

    expect(
      screen.getByRole("heading", { name: "Welcome to Tauri + React" }),
    ).toBeInTheDocument();
  });

  it("navigates to the login page", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("link", { name: "Login" }));

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
  });

  it("shows a not found page for unknown routes", () => {
    renderApp("/unknown");

    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });
});
