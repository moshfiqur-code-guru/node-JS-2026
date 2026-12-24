import { Router } from "express";
import { addUser, stats, listUsers, deleteAll, deleteById } from "../controllers/user.controller.js";

const router = Router();

router.get("/stats", stats)
router.route("/")
    .get(listUsers)
    .post(addUser)
    .delete(deleteAll);

router.route("/:id").delete(deleteById)

export default router; 
