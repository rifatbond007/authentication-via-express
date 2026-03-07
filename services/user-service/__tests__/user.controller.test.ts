import { Response } from 'express';
import User from '../models/user.model';
import { getMe, updateMe, AuthRequest } from '../models/user.controller';

jest.mock('../models/user.model');

describe('User Controller', () => {
  let mockRequest: Partial<AuthRequest>;
  let mockResponse: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    mockRequest = {
      body: {},
      user: undefined
    };
    mockResponse = {
      status: statusMock,
      json: jsonMock
    };
    jest.clearAllMocks();
  });

  const mockUser = {
    _id: '507f1f77bcf86cd799439011',
    email: 'test@example.com',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  describe('getMe', () => {
    it('should return user data successfully', async () => {
      const mockQuery = {
        select: jest.fn().mockResolvedValue(mockUser)
      };
      (User.findById as jest.Mock).mockReturnValue(mockQuery);

      mockRequest.user = { id: '507f1f77bcf86cd799439011' };

      await getMe(mockRequest as AuthRequest, mockResponse as Response);

      expect(jsonMock).toHaveBeenCalledWith(mockUser);
    });

    it('should return 404 if user not found', async () => {
      const mockQuery = {
        select: jest.fn().mockResolvedValue(null)
      };
      (User.findById as jest.Mock).mockReturnValue(mockQuery);

      mockRequest.user = { id: '507f1f77bcf86cd799439011' };

      await getMe(mockRequest as AuthRequest, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'User not found' });
    });

    it('should return 500 on server error', async () => {
      const mockQuery = {
        select: jest.fn().mockImplementation(() => {
          return Promise.reject(new Error('Database error'));
        })
      };
      (User.findById as jest.Mock).mockReturnValue(mockQuery);

      mockRequest.user = { id: '507f1f77bcf86cd799439011' };

      await getMe(mockRequest as AuthRequest, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(500);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'Server error' });
    });
  });

  describe('updateMe', () => {
    it('should update user email successfully', async () => {
      const updatedUser = {
        _id: '507f1f77bcf86cd799439011',
        email: 'newemail@example.com',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const mockQuery = {
        select: jest.fn().mockResolvedValue(updatedUser)
      };
      (User.findByIdAndUpdate as jest.Mock).mockReturnValue(mockQuery);

      mockRequest.user = { id: '507f1f77bcf86cd799439011' };
      mockRequest.body = { email: 'newemail@example.com' };

      await updateMe(mockRequest as AuthRequest, mockResponse as Response);

      expect(jsonMock).toHaveBeenCalledWith(updatedUser);
    });

    it('should return 404 if user not found', async () => {
      const mockQuery = {
        select: jest.fn().mockResolvedValue(null)
      };
      (User.findByIdAndUpdate as jest.Mock).mockReturnValue(mockQuery);

      mockRequest.user = { id: '507f1f77bcf86cd799439011' };
      mockRequest.body = { email: 'newemail@example.com' };

      await updateMe(mockRequest as AuthRequest, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'User not found' });
    });

    it('should return 500 on server error', async () => {
      const mockQuery = {
        select: jest.fn().mockImplementation(() => {
          return Promise.reject(new Error('Database error'));
        })
      };
      (User.findByIdAndUpdate as jest.Mock).mockReturnValue(mockQuery);

      mockRequest.user = { id: '507f1f77bcf86cd799439011' };
      mockRequest.body = { email: 'newemail@example.com' };

      await updateMe(mockRequest as AuthRequest, mockResponse as Response);

      expect(statusMock).toHaveBeenCalledWith(500);
      expect(jsonMock).toHaveBeenCalledWith({ message: 'Server error' });
    });
  });
});
