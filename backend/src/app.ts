import express from "express";
import cors from "cors";
import userRoutes from "./modules/users/user.routes";
import authRoutes from "./modules/auth/auth.routes";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);
export default app;