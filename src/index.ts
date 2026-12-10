import { Elysia } from "elysia";
import { healthRoutes } from "./routes/health";

const port = Number(process.env.PORT ?? 3000);

export const app = new Elysia()
  .get("/", () => ({
    message: "Belajar Vibes API is running",
  }))
  .use(healthRoutes)
  .listen(port);

console.log(
  `Server is running at http://${app.server?.hostname ?? "localhost"}:${app.server?.port ?? port}`
);
