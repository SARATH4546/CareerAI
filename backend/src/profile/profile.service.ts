import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProfileService {
    constructor(private prisma: PrismaService) { }

    async getProfile(userId: string) {
        return this.prisma.profile.findUnique({
            where: { userId },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            }
        });
    }

    async updateProfile(userId: string, data: Prisma.ProfileCreateInput) {
        // Check if profile exists
        const profile = await this.prisma.profile.findUnique({
            where: { userId },
        });

        if (profile) {
            return this.prisma.profile.update({
                where: { userId },
                data,
            });
        } else {
            return this.prisma.profile.create({
                data: {
                    ...data,
                    user: {
                        connect: { id: userId }
                    }
                },
            });
        }
    }
}
