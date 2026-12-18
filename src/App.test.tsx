import { render, screen } from "@testing-library/react";
import i18n from "i18next";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

function renderApp(initialRoute = "/") {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
      <CurrentPath />
    </MemoryRouter>,
  );
}

function CurrentPath() {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
}

describe("app routing", () => {
  it("redirects the root route to login", () => {
    renderApp();

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
    expect(screen.getByTestId("current-path")).toHaveTextContent("/login");
  });

  it("shows the login page at the login route", () => {
    renderApp("/login");

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
  });

  it("shows the login page in Spanish when Spanish is selected", async () => {
    await i18n.changeLanguage("es");
    renderApp("/login");

    expect(
      screen.getByRole("heading", { name: "Iniciar sesión" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de usuario")).toBeInTheDocument();
  });

  it("shows a not found page for unknown routes", () => {
    renderApp("/unknown");

    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });
});
