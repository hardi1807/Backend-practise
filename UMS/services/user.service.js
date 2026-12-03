
import * as userRepository from "../repositories/user.repo.js";

// Create User
export const createUserService = async (userData) => {
  const existingUser = await userRepository.getUserByEmail(
    userData.email
  );

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const user = await userRepository.createUser(userData);

  return user;
};

// Get All Users
export const getAllUsersService = async () => {
  return await userRepository.getAllUsers();
};

// Get User By ID
export const getUserByIdService = async (userId) => {
  const user = await userRepository.getUserById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

// Update User
export const updateUserService = async (userId, updateData) => {
  const existingUser = await userRepository.getUserById(userId);

  if (!existingUser) {
    throw new Error("User not found");
  }

  if (updateData.email) {
    const emailUser = await userRepository.getUserByEmail(
      updateData.email
    );

    if (emailUser && emailUser._id.toString() !== userId) {
      throw new Error("Email already exists");
    }
  }

  if (updateData.password) {
    throw new Error(
      "Password updates must use a separate secure operation"
    );
  }

  return await userRepository.updateUser(userId, updateData);
};

// Delete User
export const deleteUserService = async (userId) => {
  const user = await userRepository.deleteUser(userId);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};
