import { Controller, Get, Patch, Delete, Param, Query, Body, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from './admin.guard';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('admin')
@ApiBearerAuth()
@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
    constructor(private readonly adminService: AdminService) { }

    @Get('stats')
    @ApiOperation({ summary: 'Get dashboard statistics' })
    async getDashboardStats() {
        return this.adminService.getDashboardStats();
    }

    @Get('users')
    @ApiOperation({ summary: 'Get all users with pagination' })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    @ApiQuery({ name: 'search', required: false, type: String })
    async getAllUsers(
        @Query('page') page?: string,
        @Query('limit') limit?: string,
        @Query('search') search?: string
    ) {
        return this.adminService.getAllUsers(
            page ? parseInt(page) : 1,
            limit ? parseInt(limit) : 10,
            search
        );
    }

    @Get('users/:id')
    @ApiOperation({ summary: 'Get user by ID' })
    async getUserById(@Param('id') userId: string) {
        return this.adminService.getUserById(userId);
    }

    @Patch('users/:id/role')
    @ApiOperation({ summary: 'Update user role' })
    async updateUserRole(
        @Param('id') userId: string,
        @Body() data: { role: 'USER' | 'ADMIN' }
    ) {
        return this.adminService.updateUserRole(userId, data.role);
    }

    @Delete('users/:id')
    @ApiOperation({ summary: 'Delete user' })
    async deleteUser(@Param('id') userId: string) {
        return this.adminService.deleteUser(userId);
    }

    @Get('assessments')
    @ApiOperation({ summary: 'Get all assessments with pagination' })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    async getAllAssessments(
        @Query('page') page?: string,
        @Query('limit') limit?: string
    ) {
        return this.adminService.getAllAssessments(
            page ? parseInt(page) : 1,
            limit ? parseInt(limit) : 10
        );
    }

    @Get('analytics/career-goals')
    @ApiOperation({ summary: 'Get career goal statistics' })
    async getCareerGoalStats() {
        return this.adminService.getCareerGoalStats();
    }
}
