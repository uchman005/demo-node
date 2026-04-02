import { compare, hash } from "bcrypt";
import User from "../models/User.js"

export const signup = async (req, res) => {
    const { email, password, name, address } = req.body;
    try {
        // const user = new User({email, password, name, address});
        // user.save()
        const hashedPassword = await hash(password, 10);
        const user = await User.create({ email, password: hashedPassword, name, address });
        const { password: _, ...userWithoutPassword } = user
        res.status(201).json({ message: "User created successfully", userWithoutPassword });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error creating user", error });
    }
}
export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).lean();
    if (!user) {
        return res.status(404).json({ message: "Invalid Credentials" });
    }
    const isPasswordValid = await compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid Credentials" });
    }
    const { password: _, ...rest } = user;
    res.status(200).json({ message: "Login successful", rest });
}

export const update = async (req, res) => {
    const { name } = req.body;
    const { id } = req.params;
    // const user = await User.findByIdAndUpdate(id, {name}, {new: true}); //new: true returns the updated document
    try {
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        user.name = name;
        await user.save();
        res.status(200).json({ message: "User updated successfully", user });
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
}

export const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User deleted successfully", user });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}
export const logout = (req, res) => {
    res.send("logout page")
}

export const forgotPassword = (req, res) => {
    res.send("forgot-password page")
}
