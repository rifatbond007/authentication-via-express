import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from './models/user.model';

interface AuthRequest extends Request {
  user?: {
    id: string;
  };
}

export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let token: string | undefined;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      res.status(401).json({
        message: 'Not authorized, no token'
      });
      return;
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
      const user = await User.findById(decoded.id).select('-password');

      if (!user) {
        res.status(401).json({
          message: 'Not authorized, user not found'
        });
        return;
      }

      req.user = { id: user._id.toString() };
      next();
    } catch (_error) {
      res.status(401).json({
        message: 'Not authorized, token invalid'
      });
    }
  } catch (_error) {
    res.status(500).json({
      message: 'Server error'
    });
  }
};
