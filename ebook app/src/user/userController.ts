import { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import bcrypt from "bcrypt";
import userModel from "./userModel";
import { sign } from "jsonwebtoken";
import { config } from "../config/config";
import { User } from "./userTypes";

// ===== Registering a new user =====
const createUser = async (req: Request, res: Response, next: NextFunction) => {
  const { name, email, password } = req.body;

  // Data Validation:
  if (!name || !email || !password) {
    const error = createHttpError(400, "All fields are required.");
    return next(error);
  }

  // Database Interaction:
  try {
    const user = await userModel.findOne({ email });
    if (user) {
      const error = createHttpError(
        400,
        "User already exists with this email.",
      );
      return next(error);
    }
  } catch (err) {
    return next(
      createHttpError(500, "Error while getting user from database."),
    );
  }

  // Hashing Password:
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create User:
  let newUser: User;
  try {
    newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });
  } catch (err) {
    return next(createHttpError(500, "Error while creating user in database."));
  }

  // Access Token Generation:
  try {
    const token = sign({ sub: newUser._id }, config.jwtSecret as string, {
      expiresIn: "7d",
      algorithm: "HS256",
    });
    res.status(201).json({
      token: token,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    return next(createHttpError(500, "Error while signing JWT token."));
  }
};

// ===== Logging in an existing user =====
const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;

  // Data Validation:
  if (!email || !password) {
    return next(createHttpError(400, "All fields are required."));
  }

  // Database Interaction:
  let user: User | null;
  try {
    user = await userModel.findOne({ email });
    if (!user) {
      return next(createHttpError(401, "User not found."));
    }
  } catch (err) {
    return next(
      createHttpError(500, "Error while getting user from database."),
    );
  }

  // Password Verification:
  let isMatch: boolean;
  try {
    isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const error = createHttpError(401, "Username or password is incorrect.");
      return next(error);
    }
  } catch (err) {
    return next(createHttpError(500, "Error while verifying user password."));
  }

  // Access Token Generation:
  try {
    const token = sign({ sub: user._id }, config.jwtSecret as string, {
      expiresIn: "7d",
      algorithm: "HS256",
    });
    res.status(201).json({
      token: token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    return next(createHttpError(500, "Error while signing JWT token."));
  }
};

export { createUser, loginUser };
