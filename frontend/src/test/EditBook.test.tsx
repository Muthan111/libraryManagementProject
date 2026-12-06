import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import EditBook from "../pages/EditBook";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

vi.mock("../utils/auth", () => ({
  getToken: () => "token",
}));

describe("EditBook", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    (globalThis as any).fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: { name: "Existing", Author: "A", ISBN: "789", bookCode: "BCX" },
      }),
    });
  });

  it("loads book and submits update", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={["/admin/edit/BKX"]}>
          <Routes>
            <Route path="/admin/edit/:bookCode" element={<EditBook />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() =>
      expect(screen.getByDisplayValue(/Existing/i)).toBeTruthy(),
    );
    expect((globalThis as any).fetch).toHaveBeenCalledWith(
      expect.stringContaining("/book/BKX"),
      expect.any(Object),
    );

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: "Updated" },
    });
    fireEvent.click(screen.getByText(/Save/i));

    await waitFor(() =>
      expect((globalThis as any).fetch).toHaveBeenCalledTimes(2),
    );
    expect((globalThis as any).fetch).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining("/book/BKX"),
      expect.objectContaining({
        method: "PATCH",
        body: JSON.stringify({
          name: "Updated",
          Author: "A",
          ISBN: "789",
        }),
      }),
    );
  });
});
