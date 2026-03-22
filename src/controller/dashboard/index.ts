import Elysia from "elysia";
import { getDashboard } from "../../services";

const dashRoutes = new Elysia({ prefix: "/dashboard" }).get("/", getDashboard);

export default dashRoutes;
