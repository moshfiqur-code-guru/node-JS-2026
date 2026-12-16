import User from "../model/user.model.js";
export const getUserStats = async () => {
    const totalUsers = await User.countDocuments();
    const adminUsers = await User.countDocuments({ role: "admin" })
    return totalUsers;
}