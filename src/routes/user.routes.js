import { Router } from "express";
import { stats } from "../controllers/user.controller.js";

const router = Router();

router.get("/stats", stats)

export default router;