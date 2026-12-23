import { Router } from "express";
import { addUser, stats, listUsers, deleteAll } from "../controllers/user.controller.js";

const router = Router();

router.get("/stats", stats)
router.route("/")
    .get(listUsers)
    .post(addUser)
    .delete(deleteAll);

export default router; 