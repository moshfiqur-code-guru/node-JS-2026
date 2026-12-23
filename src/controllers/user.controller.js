import { getUserStats, createUser, getUsers, deleteAllUser } from "../services/user.service.js";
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

export const listUsers = async (req, res, next) => {
    try {
        const users = await getUsers();
        res.status(200).json({
            success: true,
            data: users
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