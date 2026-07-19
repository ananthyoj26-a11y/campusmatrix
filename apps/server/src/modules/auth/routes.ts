import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import { z } from 'zod';
import { CustomError } from '../../middleware/errorHandler';

const router = Router();
const prisma = new PrismaClient();

// ============================================
// VALIDATION SCHEMAS
// ============================================

const SignupSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['STUDENT', 'FACULTY', 'PLACEMENT_OFFICER', 'RECRUITER', 'ALUMNI']),
});

const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const RefreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

// ============================================
// TYPES
// ============================================

type SignupData = z.infer<typeof SignupSchema>;
type LoginData = z.infer<typeof LoginSchema>;

// ============================================
// HELPER FUNCTIONS
// ============================================

const generateTokens = (userId: string, uid: string, email: string, role: string) => {
  const accessToken = jwt.sign(
    { id: userId, uid, email, role },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '1h' }
  );

  const refreshToken = jwt.sign(
    { id: userId, uid, email, role },
    process.env.JWT_REFRESH_SECRET || 'refresh-secret',
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
};

// ============================================
// ROUTES
// ============================================

// POST /api/v1/auth/signup
router.post('/signup', async (req: Request, res: Response) => {
  try {
    const validatedData = SignupSchema.parse(req.body);
    const { email, firstName, lastName, password, role } = validatedData;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new CustomError('User already exists', 409);
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 12);

    // Create user (Firebase UID will be added later in integration)
    const user = await prisma.user.create({
      data: {
        email,
        firstName,
        lastName,
        role,
        uid: `temp-${Date.now()}`, // Placeholder for Firebase UID
      },
    });

    // Create role-specific profile
    if (role === 'STUDENT') {
      await prisma.student.create({
        data: {
          userId: user.id,
          branch: 'Computer Science',
          semester: 1,
        },
      });
    } else if (role === 'FACULTY') {
      await prisma.faculty.create({
        data: {
          userId: user.id,
        },
      });
    } else if (role === 'RECRUITER') {
      await prisma.recruiter.create({
        data: {
          userId: user.id,
          company: 'Company TBD',
        },
      });
    }

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user.id, user.uid, user.email, user.role);

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors,
      });
    }

    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error('Signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
});

// POST /api/v1/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const validatedData = LoginSchema.parse(req.body);
    const { email, password } = validatedData;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new CustomError('Invalid credentials', 401);
    }

    if (!user.isActive) {
      throw new CustomError('User account is disabled', 403);
    }

    // Verify password (placeholder - Firebase would handle this)
    // const isPasswordValid = await bcryptjs.compare(password, hashedPassword);
    // if (!isPasswordValid) {
    //   throw new CustomError('Invalid credentials', 401);
    // }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user.id, user.uid, user.email, user.role);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors,
      });
    }

    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
});

// POST /api/v1/auth/refresh
router.post('/refresh', async (req: Request, res: Response) => {
  try {
    const validatedData = RefreshTokenSchema.parse(req.body);
    const { refreshToken } = validatedData;

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'refresh-secret') as {
      id: string;
      uid: string;
      email: string;
      role: string;
    };

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user || !user.isActive) {
      throw new CustomError('Invalid refresh token', 401);
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokens(
      user.id,
      user.uid,
      user.email,
      user.role
    );

    res.status(200).json({
      success: true,
      message: 'Token refreshed successfully',
      data: {
        accessToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors,
      });
    }

    console.error('Refresh token error:', error);
    res.status(401).json({
      success: false,
      message: 'Invalid or expired refresh token',
    });
  }
});

// POST /api/v1/auth/logout
router.post('/logout', (req: Request, res: Response) => {
  // Token blacklisting would be implemented with Redis
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

export default router;
