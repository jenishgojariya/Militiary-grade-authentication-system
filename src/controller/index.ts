import Elysia from "elysia";
import authRoutes from "./auth";
import dashboardRoutes from "./dashboard";
import { authMiddleware } from "../services";

const app = new Elysia()
  .use(authRoutes)
  .on("beforeHandle", authMiddleware)
  .use(dashboardRoutes);

export default app;
