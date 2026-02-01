import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

class UpdateProfileDto {
    name?: string;
    email?: string;
}

class ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Get current user profile' })
    async getProfile(@Request() req) {
        return this.usersService.findById(req.user.userId);
    }

    @Patch('profile')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Update user profile' })
    async updateProfile(@Request() req, @Body() data: UpdateProfileDto) {
        return this.usersService.updateProfile(req.user.userId, data);
    }

    @Patch('password')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Change user password' })
    async changePassword(@Request() req, @Body() data: ChangePasswordDto) {
        return this.usersService.changePassword(req.user.userId, data.currentPassword, data.newPassword);
    }
}
