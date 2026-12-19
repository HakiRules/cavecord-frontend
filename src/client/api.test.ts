import { afterEach, describe, expect, it, vi } from "vitest";
import { authenticationApi } from "./api";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("API client credentials", () => {
  it("uses browser credentials for login and accepts the session cookie", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: "user-id", username: "caveuser" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await authenticationApi.login({
      loginRequest: { username: "caveuser", password: "password123" },
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3000/auth/login",
      expect.objectContaining({ credentials: "include" }),
    );
  });
});
