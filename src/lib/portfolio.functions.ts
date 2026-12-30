import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { portfolioContentSchema } from "./portfolio-schema";
import {
  ensureAdmin,
  isAdmin,
  readPortfolioContent,
  savePortfolioContent,
} from "./portfolio.server";

/** Public: the content every visitor sees. */
export const getPortfolio = createServerFn({ method: "GET" }).handler(async () => {
  const { supabasePublic } = await import("@/integrations/supabase/client.server");
  return readPortfolioContent(supabasePublic);
});

/** Whether the signed-in account may use the dashboard. */
export const getAdminStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => ({
    isAdmin: await isAdmin(context.supabase, context.userId),
  }));

/** Admin only: saves the whole site content and returns what is now stored. */
export const savePortfolio = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => portfolioContentSchema.parse(data))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    await savePortfolioContent(context.supabase, data);
    return readPortfolioContent(context.supabase);
  });
