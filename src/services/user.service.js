import User from "../model/user.model.js";
export const getUserStats = async () => {
    const [total, admin, active, inactive] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: "Admin" }),
        User.countDocuments({ status: "Inactive" }),
        User.countDocuments({ status: "Active" })
    ]);
    return { total, admin, active, inactive }
}
export const createUser = async (userData) => User.create(userData);

export const getUsers = async () => await User.find()
export const deleteAllUser = async () => await User.deleteMany();

export const deleteUserById = async (id) => await User.findByIdAndDelete(id)
