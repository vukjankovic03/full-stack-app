import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import appointmentRoutes from "./modules/appointment/appointment.routes.js";
const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/appointments", appointmentRoutes);


export default app;