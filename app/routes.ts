import {
  index,
  layout,
  route,
  type RouteConfig,
} from "@react-router/dev/routes";

export default [
  route("login", "routes/login.tsx"),
  route("reset-password", "routes/admin-password-reset.tsx"),
  layout("routes/protected.tsx", [
    index("routes/home.tsx"),
    route("reports", "routes/report-list.tsx"),
    route("admins", "routes/admin-manager.tsx"),
    route("users", "routes/user-list.tsx"),
    route("users/:userId", "routes/user-detail.tsx"),
  ]),
] satisfies RouteConfig;
