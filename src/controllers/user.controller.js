import { getUserStats, createUser, getUsers, deleteAllUser, deleteUserById, getById, updateUserById } from "../services/user.service.js";
export const stats = async (req, res, next) => {
    try {
        const statistics = await getUserStats();
        res.status(200).json({ success: true, message: "Stats route is successfull", data: statistics })
    } catch (error) {
        next(error)
    }
}

export const addUser = async (req, res, next) => {
    try {
        const { firstname, lastname, email, phone, address, role, status } = req.body;
        const user = await createUser({ firstname, lastname, email, phone, address, role, status });
        res.status(201).json({
            succes: true,
            message: "User created successfully",
            data: user
        })
    } catch (error) {
        next(error)
    }
}

export const updateUser = async (req, res, next) => {
    try {
        const data = req.body;
        const id = req.params.id;
        const user = await updateUserById(id, data);
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        })
    } catch (error) {
        next(error)
    }
}

export const getUserById = async (req, res, next) => {
    try {
        const user = await getById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        res.status(200).json({
            success: true,
            data: user
        })
    } catch (error) {
        next(error)
    }
}

export const listUsers = async (req, res, next) => {
    try {
        const page = Number(req.query.page);
        const limit = Number(req.query.limit);
        const search = req.query.search;
        const { users, pagination } = await getUsers({ page, limit, search });
        res.status(200).json({
            success: true,
            data: users,
            pagination
        })
    } catch (error) {
        next(error)
    }
}

export const deleteAll = async (req, res, next) => {
    try {
        await deleteAllUser();
        res.status(200).json({
            success: true,
            message: "Deleted all users"
        })
    } catch (error) {
        next(error)
    }
}

export const deleteById = async (req, res, next) => {
    try {
        await deleteUserById(req.params.id);
        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}
