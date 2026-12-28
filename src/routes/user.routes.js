import { Router } from "express";
import { addUser, stats, listUsers, deleteAll, deleteById, getUserById, updateUser } from "../controllers/user.controller.js";

const router = Router();

router.get("/stats", stats)
router.route("/")
    .get(listUsers)
    .post(addUser)
    .delete(deleteAll);

router.route("/:id")
    .get(getUserById)
    .patch(updateUser)
    .delete(deleteById)

export default router; 
