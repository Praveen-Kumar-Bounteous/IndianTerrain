import express from "express"
import { categoryRoutes } from "./modules/category/category.routes";
import cookieParser from "cookie-parser";
import authRoutes from "./modules/auth/auth.routes";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (_req, res) => {
    res.send("Welcome to Indian Terrain Backend")
});

app.use("/api/categories", categoryRoutes)
app.use("/api/auth", authRoutes)

export default app;