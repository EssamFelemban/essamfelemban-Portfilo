import { describe, expect, it } from "vitest";
import { ensureAdmin } from "@/lib/portfolio.server";

type Rpc = Parameters<typeof ensureAdmin>[0];
const dbAnswering = (data: boolean | null, error: unknown = null) =>
  ({ rpc: async () => ({ data, error }) }) as unknown as Rpc;

describe("dashboard access", () => {
  it("lets an account with the admin role through", async () => {
    await expect(ensureAdmin(dbAnswering(true), "admin-id")).resolves.toBeUndefined();
  });

  it("refuses an account without the admin role", async () => {
    await expect(ensureAdmin(dbAnswering(false), "someone-else")).rejects.toThrow(
      "does not have dashboard access",
    );
  });

  it("refuses when the role check itself fails", async () => {
    await expect(ensureAdmin(dbAnswering(null, { message: "down" }), "admin-id")).rejects.toThrow();
  });
});
