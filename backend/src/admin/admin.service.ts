import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
    constructor(private prisma: PrismaService) { }

    // Dashboard Statistics
    async getDashboardStats() {
        const [totalUsers, totalAssessments, recentUsers] = await Promise.all([
            this.prisma.user.count(),
            this.prisma.profile.count(),
            this.prisma.user.findMany({
                take: 5,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    createdAt: true,
                }
            })
        ]);

        return {
            totalUsers,
            totalAssessments,
            recentUsers,
            stats: {
                usersThisMonth: await this.getUsersThisMonth(),
            }
        };
    }

    private async getUsersThisMonth() {
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        return this.prisma.user.count({
            where: {
                createdAt: {
                    gte: startOfMonth
                }
            }
        });
    }

    // User Management
    async getAllUsers(page: number = 1, limit: number = 10, search?: string) {
        const skip = (page - 1) * limit;

        const where = search ? {
            OR: [
                { name: { contains: search, mode: 'insensitive' as any } },
                { email: { contains: search, mode: 'insensitive' as any } },
            ]
        } : {};

        const [users, total] = await Promise.all([
            this.prisma.user.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    createdAt: true,
                    profile: {
                        select: {
                            currentStage: true,
                            careerGoal: true,
                        }
                    }
                }
            }),
            this.prisma.user.count({ where })
        ]);

        return {
            users,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    async getUserById(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            include: {
                profile: true,
            }
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    async updateUserRole(userId: string, role: 'USER' | 'ADMIN') {
        const user = await this.prisma.user.findUnique({
            where: { id: userId }
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return this.prisma.user.update({
            where: { id: userId },
            data: { role: role as any }
        });
    }

    async deleteUser(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId }
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        // Delete user's profile first (if exists)
        await this.prisma.profile.deleteMany({
            where: { userId }
        });

        // Delete user
        await this.prisma.user.delete({
            where: { id: userId }
        });

        return { message: 'User deleted successfully' };
    }

    // Assessment Analytics
    async getAllAssessments(page: number = 1, limit: number = 10) {
        const skip = (page - 1) * limit;

        const [profiles, total] = await Promise.all([
            this.prisma.profile.findMany({
                skip,
                take: limit,
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            createdAt: true,
                        }
                    }
                }
            }),
            this.prisma.profile.count()
        ]);

        return {
            assessments: profiles,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    async getCareerGoalStats() {
        const profiles = await this.prisma.profile.findMany({
            select: { careerGoal: true }
        });

        const goalCounts = profiles.reduce((acc, profile) => {
            const goal = profile.careerGoal || 'Undecided';
            acc[goal] = (acc[goal] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(goalCounts).map(([goal, count]) => ({
            goal,
            count
        }));
    }
}
