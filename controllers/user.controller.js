import { User } from "../models/user.model.js";

export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }
    const user = new User({ name, email });
    await user.save();
    res.status(201).json({ message: "New user created", userId: user._id });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
