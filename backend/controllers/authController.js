import { User } from "../models/User.js";
import { hashPassword, comparePassword } from "../helpers/authHelper.js";
import JWT from "jsonwebtoken";
import { ErrorHandler } from "../utils/errorHandler.js";

export const registerController = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name) {
      return next(new ErrorHandler("Name is required", 400));
    }

    if (!email) {
      return next(new ErrorHandler("Email is required", 400));
    }

    if (!password) {
      return next(new ErrorHandler("Password is required", 400));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(
        new ErrorHandler("User already registered. Please login.", 400)
      );
    }

    const hashedPassword = await hashPassword(password);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 0, // Default role is 0 (non-admin)
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new ErrorHandler("Invalid email or password", 400));
    }

    const user = await User.findOne({ email });

    if (!user) {
      return next(new ErrorHandler("Email not registered.", 404));
    }

    const match = await comparePassword(password, user.password);

    if (!match) {
      return next(new ErrorHandler("Invalid password.", 401));
    }

    const token = JWT.sign({ _id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "5d",
    });

    res.status(200).send({
      success: true,
      message: "Login successful.",
      user: {
        _id: user._id, 
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return next(new ErrorHandler("User not found", 404));
    }
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log(error);
    
    next(error);
  }
};
