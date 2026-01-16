

import Employee from "../models/employee.js";   
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
   
const register = async (req, res) => {
    console.log("REQ BODY:", req.body);
    try{
        const{ username, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user= new Employee({
            username,
            password: hashedPassword,
            role
        });
        await user.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error("Register Error:", error); 
        res.status(500).json({ error: "Internal server Error " });
    }

};
const login =  async (req, res) => {
    try{
        const { username, password } = req.body;
    const user = await Employee.findOne({ username });
    if (!user) {
        return res.status(400).json({ error: "User not found" });
    }
    const ismatch = await bcrypt.compare(password, user.password);
    if (!ismatch) {
        return res.status(400).json({ error: "Invalid credentials" });  
    }
    const token = jwt.sign(
        { userId: user._id, role: user.role },
        process.env.JWT_SECRET, 
        { expiresIn: "1h" }
    );
    res.status(200).json({ token });    

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

export { register, login };