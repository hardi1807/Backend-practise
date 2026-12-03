import express from "express";

import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controller/user.controller.js";

import validate from "../middleware/validate.middleware.js";

import {
  createUserSchema,
  updateUserSchema,
  userIdSchema
} from "../validators/user.validation.js";

const router = express.Router();

router.post("/", validate(createUserSchema), createUser);

router.get("/", getAllUsers);

router.get("/:id", validate(userIdSchema, "params"), getUserById);

router.put(
  "/:id",
  validate(userIdSchema, "params"),
  validate(updateUserSchema),
  updateUser
);

router.delete("/:id", validate(userIdSchema, "params"), deleteUser);

export default router;