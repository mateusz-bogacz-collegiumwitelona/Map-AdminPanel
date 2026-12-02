import {
  index,
  layout,
  route,
  type RouteConfig,
} from "@react-router/dev/routes";

export default [
  route("login", "routes/login.tsx"),
  route("admin-password-reset", "routes/admin-password-reset.tsx"),
  layout("routes/protected.tsx", [
    index("routes/home.tsx"),
    route("reports", "routes/report-list.tsx"),
    route("admins", "routes/admin-manager.tsx"),
  ]),
] satisfies RouteConfig;
