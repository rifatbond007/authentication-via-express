import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/auth.model';
import { register, login } from '../models/auth.controller';

jest.mock('../models/auth.model');
jest.mock('jsonwebtoken');

describe('Auth Controller', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    mockRequest = {
      body: {}
    };
    mockResponse = {
      status: statusMock,
      json: jsonMock
    };
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'test@example.com',
        matchPassword: jest.fn()
      };

      (User.findOne as jest.Mock).mockResolvedValue(null);
      (User.create as jest.Mock).mockResolvedValue(mockUser);
      (jwt.sign as jest.Mock).mockReturnValue('mock-token');

      mockRequest.body = { email: 'test@example.com', password: 'password123' };

      await register(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(201);
      expect(jsonMock).toHaveBeenCalledWith({
        token: 'mock-token',
        user: {
          id: mockUser._id,
          email: mockUser.email
        }
      });
    });

    it('should return 400 if user already exists', async () => {
      const existingUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'test@example.com'
      };

      (User.findOne as jest.Mock).mockResolvedValue(existingUser);

      mockRequest.body = { email: 'test@example.com', password: 'password123' };

      await register(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'User already exists' });
    });

    it('should return 500 on server error', async () => {
      (User.findOne as jest.Mock).mockRejectedValue(new Error('Database error'));

      mockRequest.body = { email: 'test@example.com', password: 'password123' };

      await register(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(500);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'Server error' });
    });
  });

  describe('login', () => {
    it('should login successfully with correct credentials', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'test@example.com',
        matchPassword: jest.fn().mockResolvedValue(true)
      };

      (User.findOne as jest.Mock).mockResolvedValue(mockUser);
      (jwt.sign as jest.Mock).mockReturnValue('mock-token');

      mockRequest.body = { email: 'test@example.com', password: 'password123' };

      await login(mockRequest as Request, mockResponse as Response);

      expect(jsonMock).toHaveBeenCalledWith({
        token: 'mock-token',
        user: {
          id: mockUser._id,
          email: mockUser.email
        }
      });
    });

    it('should return 400 if user not found', async () => {
      (User.findOne as jest.Mock).mockResolvedValue(null);

      mockRequest.body = { email: 'test@example.com', password: 'password123' };

      await login(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'Invalid credentials' });
    });

    it('should return 400 if password is incorrect', async () => {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'test@example.com',
        matchPassword: jest.fn().mockResolvedValue(false)
      };

      (User.findOne as jest.Mock).mockResolvedValue(mockUser);

      mockRequest.body = { email: 'test@example.com', password: 'wrongpassword' };

      await login(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'Invalid credentials' });
    });

    it('should return 500 on server error', async () => {
      (User.findOne as jest.Mock).mockRejectedValue(new Error('Database error'));

      mockRequest.body = { email: 'test@example.com', password: 'password123' };

      await login(mockRequest as Request, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(500);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'Server error' });
    });
  });
});
