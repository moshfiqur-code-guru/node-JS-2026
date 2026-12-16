import { getUserStats } from "../services/user.service.js";
export const stats = async (req, res, next) => {
    try {
        const statistics = await getUserStats();
        res.status(200).json({ success: true, message: "Stats route is successfull", data: statistics })
    } catch (error) {
        next(error)
    }
}