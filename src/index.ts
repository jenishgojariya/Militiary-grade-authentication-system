import "dotenv/config";
import { Elysia } from "elysia";
import routes from "./controller";
import cors from "@elysiajs/cors";
import securityHeaders from "./utils/securityHeaders";
import { response } from "./utils";

const app = new Elysia()
  .onError(({ code, error, set }) => {
    if (code === "VALIDATION") {
      set.status = 400;
      return response(null, "Credentials missing", false);
    }
  })
  .use(
    cors({
      origin: "https://localhost:3000.com",
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true,
    }).onBeforeHandle(({ request }) => {
      const origin = request.headers.get("origin");

      if (origin && origin !== process.env.BASE_URL) {
        throw new Error("Forbidden origin");
      }
    }),
  )
  .use(securityHeaders)

  .use(routes)
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
