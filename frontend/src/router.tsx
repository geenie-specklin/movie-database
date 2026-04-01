import { createRouter } from "@tanstack/react-router";

// Import the route tree
import { Route as RootRoute } from "./routes/__root";
import { Route as IndexRoute } from "./routes/index";
import { Route as AddRoute } from "./routes/add";
import { Route as StatsRoute } from "./routes/stats";

const routeTree = RootRoute.addChildren([IndexRoute, AddRoute, StatsRoute]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
