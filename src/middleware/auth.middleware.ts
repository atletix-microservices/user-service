import { Request, Response, NextFunction } from "express";
import axios from "axios";

export interface AuthRequest extends Request {
  user?: any;
}

export const verifyToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Malformed token" });
  }

  try {
    const response = await axios.get(`${process.env.AUTH_SERVICE_URL}/validate`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (response.data.valid) {
      req.user = { userId: response.data.userId };
      next();
    } else {
      res.status(401).json({ message: "Invalid token" });
    }
  } catch (error) {
    res.status(401).json({ message: "Authentication failed" });
  }
};
