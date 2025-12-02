import { Request, Response, NextFunction, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import User from "../models/user";

export interface AuthRequest extends Request {
  user?: any;
}

export const protect: RequestHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ message: "No authorization header" });
    }

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Invalid authorization format" });
    }

    const token = authHeader.substring(7); // Remove "Bearer " prefix

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Check for secret
    const accessSecret = process.env.ACCESS_SECRET;
    if (!accessSecret) {
      console.error("ACCESS_SECRET environment variable is not set");
      return res.status(500).json({ message: "Server configuration error" });
    }

    // Verify token with proper error handling
    let decoded: any;
    try {
      decoded = jwt.verify(token, accessSecret);
    } catch (jwtError) {
      if (jwtError instanceof jwt.TokenExpiredError) {
        return res.status(401).json({ message: "Token expired" });
      }
      if (jwtError instanceof jwt.JsonWebTokenError) {
        return res.status(401).json({ message: "Invalid token" });
      }
      throw jwtError;
    }

    // Check if decoded token has required fields
    if (!decoded || typeof decoded !== 'object' || !decoded.userId) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    // Find user
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    
    // Attach user to request
    (req as AuthRequest).user = user;
    next();
  } catch (error: any) {
    console.error("Auth middleware error:", error);
    return res.status(500).json({ message: "Authentication failed" });
  }
};