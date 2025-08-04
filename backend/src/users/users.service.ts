import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const { password, ...userData } = createUserDto;
    
    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: userData.email },
    });
    
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create user with profile
    const user = await this.prisma.user.create({
      data: {
        ...userData,
        password: hashedPassword,
        profile: {
          create: {
            interests: [],
            careerGoals: [],
          },
        },
      },
      include: {
        profile: true,
      },
    });
    
    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async findAll(page = 1, limit = 10, role?: string) {
    const skip = (page - 1) * limit;
    
    const where = role ? { role } : {};
    
    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        include: {
          profile: true,
          _count: {
            select: {
              roadmaps: true,
              achievements: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({ where }),
    ]);
    
    return {
      data: users,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        roadmaps: {
          include: {
            career: true,
            stepProgress: true,
          },
        },
        achievements: {
          include: {
            achievement: true,
          },
        },
        mentorProfile: true,
        institutionProfile: true,
      },
    });
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    // Remove password from response
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: {
        profile: true,
      },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const { password, ...userData } = updateUserDto;
    
    // Check if user exists
    const existingUser = await this.prisma.user.findUnique({
      where: { id },
    });
    
    if (!existingUser) {
      throw new NotFoundException('User not found');
    }
    
    // Prepare update data
    const updateData: any = userData;
    
    // Hash new password if provided
    if (password) {
      updateData.password = await bcrypt.hash(password, 12);
    }
    
    const user = await this.prisma.user.update({
      where: { id },
      data: updateData,
      include: {
        profile: true,
      },
    });
    
    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async updateProfile(userId: string, updateProfileDto: UpdateUserProfileDto) {
    // Check if user exists
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    // Update or create profile
    const profile = await this.prisma.userProfile.upsert({
      where: { userId },
      update: updateProfileDto,
      create: {
        userId,
        ...updateProfileDto,
      },
    });
    
    return profile;
  }

  async addXP(userId: string, xpAmount: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    const newXP = user.xpPoints + xpAmount;
    const newLevel = Math.floor(newXP / 500) + 1;
    
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        xpPoints: newXP,
        level: newLevel,
      },
    });
  }

  async getUserStats(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        roadmaps: true,
        achievements: true,
        stepProgress: true,
      },
    });
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    const completedRoadmaps = user.roadmaps.filter(r => r.isCompleted).length;
    const totalStepsCompleted = user.stepProgress.filter(s => s.isCompleted).length;
    const achievementsEarned = user.achievements.length;
    
    return {
      level: user.level,
      xpPoints: user.xpPoints,
      completedRoadmaps,
      totalRoadmaps: user.roadmaps.length,
      totalStepsCompleted,
      achievementsEarned,
      joinedAt: user.createdAt,
    };
  }

  async remove(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    await this.prisma.user.delete({
      where: { id },
    });
    
    return { message: 'User deleted successfully' };
  }

  async searchUsers(query: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    
    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where: {
          OR: [
            { firstName: { contains: query, mode: 'insensitive' } },
            { lastName: { contains: query, mode: 'insensitive' } },
            { email: { contains: query, mode: 'insensitive' } },
            { username: { contains: query, mode: 'insensitive' } },
          ],
        },
        skip,
        take: limit,
        include: {
          profile: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({
        where: {
          OR: [
            { firstName: { contains: query, mode: 'insensitive' } },
            { lastName: { contains: query, mode: 'insensitive' } },
            { email: { contains: query, mode: 'insensitive' } },
            { username: { contains: query, mode: 'insensitive' } },
          ],
        },
      }),
    ]);
    
    return {
      data: users.map(({ password, ...user }) => user),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}