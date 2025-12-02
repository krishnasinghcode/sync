import User from "../models/user";
import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";

const generateTokens = (userId: string, email: string): { accessToken: string; refreshToken: string } => {
    // Fix the typo: ACCESSSECRET -> ACCESSSECRET (remove extra S)
    const accessSecret = process.env.ACCESS_SECRET; // Handle both names
    const refreshSecret = process.env.REFRESH_SECRET;
    
    if (!accessSecret || !refreshSecret) throw new Error("JWT secrets missing");

    const accessToken = jwt.sign({ userId, email }, accessSecret, { expiresIn: "1d" });
    const refreshToken = jwt.sign({ userId, email }, refreshSecret, { expiresIn: "7d" });

    return { accessToken, refreshToken };
}

export const signup = async (req: Request, res: Response) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        if (!firstName || !lastName || !email || !password)
            return res.status(400).json({ message: "All fields are required" });

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ firstName, lastName, email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: "User created successfully" });
    } catch (err) {
        console.error("Signup error:", err);
        res.status(500).json({ message: "Signup failed" });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: "All fields are required" });

        const existingUser = await User.findOne({ email });
        if (!existingUser || !(await bcrypt.compare(password, existingUser.password)))
            return res.status(400).json({ message: "Invalid credentials" });

        const { accessToken, refreshToken } = generateTokens(existingUser._id.toString(), email);

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        });

        res.status(200).json({ message: "Login successful", accessToken });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "Login failed" });
    }
};

export const logout = async (req: Request, res: Response) => {
    try {
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            path: "/"
        });
        res.status(200).json({ message: "Logged out successfully" });
    } catch (err) {
        console.error("Logout error:", err);
        res.status(500).json({ message: "Logout failed" });
    }
};
