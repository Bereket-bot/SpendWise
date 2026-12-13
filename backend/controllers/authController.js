import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const registerUser = async (req, res) => {
    try {
     const { name, email, password } = req.body;
     const cleanName=name.trim();
     const cleanEmail=email.trim().toLowerCase();
     const salt=await bcrypt.genSalt(10);
     const hashedPassword=await bcrypt.hash(password,salt);
     const existingUser = await User.findOne({ email: cleanEmail });

     if (existingUser) {
         return res.status(400).json({ success: false, message: "User already exists" });
     }
     if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }
     const newUser = new User({ name: cleanName, email: cleanEmail, password: hashedPassword });
     await newUser.save();
     res.status(201).json({ success: true, message: "User registered successfully" });
    } catch (error) {
     res.status(500).json({ success: false, message: error.message });
    }}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const cleanEmail=email.trim().toLowerCase();
        const user = await User.findOne({ email: cleanEmail });
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
       
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }
         const token =jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.status(200).json({ success: true, message: "User logged in successfully", token:token,user:{id:user._id,name:user.name,email:user.email} });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};