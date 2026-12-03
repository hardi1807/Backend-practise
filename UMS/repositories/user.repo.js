
import User from "../models/user.js";

// Create user
export const createUser = async (userData) => {
  return await User.create(userData);
};

// Get all users
export const getAllUsers = async () => {
  return await User.find().sort({ createdAt: -1 });
};

// Get user by ID
export const getUserById = async (userId) => {
  return await User.findById(userId);
};

// Get user by email
export const getUserByEmail = async (email) => {
  return await User.findOne({ email: email.toLowerCase().trim() });
};

// Update user
export const updateUser = async (userId, updateData) => {
  return await User.findByIdAndUpdate(
    userId,
    updateData,
    {
      new: true,
      runValidators: true
    }
  );
};

// Delete user
export const deleteUser = async (userId) => {
  return await User.findByIdAndDelete(userId);
};
