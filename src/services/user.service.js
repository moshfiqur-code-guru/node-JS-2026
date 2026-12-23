import User from "../model/user.model.js";
export const getUserStats = async () => {
    const totalUsers = await User.countDocuments();
    const adminUsers = await User.countDocuments({ role: "admin" })
    return totalUsers;
}
export const createUser = async (userData) => User.create(userData);

export const getUsers = async () => await User.find()
export const deleteAllUser = async () => await User.deleteMany();