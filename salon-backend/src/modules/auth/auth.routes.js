import express from "express";
import { me } from "./auth.controller.js";
import { verifyToken } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.get("/me", verifyToken, me);

export default router;