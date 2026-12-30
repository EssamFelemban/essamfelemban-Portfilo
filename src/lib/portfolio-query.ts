import { queryOptions } from "@tanstack/react-query";
import { getPortfolio } from "./portfolio.functions";

export const portfolioQueryOptions = queryOptions({
  queryKey: ["portfolio"],
  queryFn: () => getPortfolio(),
});
