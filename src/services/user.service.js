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

export const getUsers = async ({ page, limit, search, direction, column }) => {
    const skip = (page - 1) * limit;
    const filter = {}
    if (search) {
        filter.$or = [
            { firstname: { $regex: search, $options: 'i' } },
            { lastname: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
        ]
    }

    const [users, total] = await Promise.all([User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit), User.countDocuments()]);
    return {
        users,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    }
}

export const updateUserById = async (id, data) => await User.findByIdAndUpdate(id, data);

export const getById = async (id) => await User.findById(id)

export const deleteAllUser = async () => await User.deleteMany();

export const deleteUserById = async (id) => await User.findByIdAndDelete(id)
