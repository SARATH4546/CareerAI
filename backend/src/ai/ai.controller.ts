import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProfileService } from '../profile/profile.service';

@ApiTags('ai')
@ApiBearerAuth()
@Controller('ai')
export class AiController {
    constructor(
        private readonly aiService: AiService,
        private readonly profileService: ProfileService
    ) { }

    @UseGuards(JwtAuthGuard)
    @Post('recommend')
    @ApiOperation({ summary: 'Generate AI career recommendations' })
    async generateRecommendations(@Request() req, @Body() data: { assessmentResponses: any }) {
        // Fetch full profile to give context to AI (may be null for new users)
        const profile = await this.profileService.getProfile(req.user.userId);

        // Use profile data if available, otherwise create minimal profile from assessment
        const userProfile = profile || {
            currentStage: data.assessmentResponses.stage || 'Unknown',
            interests: data.assessmentResponses.interests || [],
            careerGoal: data.assessmentResponses.goal || 'Undecided',
            strengths: data.assessmentResponses.strength || 'Not provided'
        };

        // Combine profile + specific assessment answers
        return this.aiService.generateCareerAdvice(userProfile, data.assessmentResponses);
    }
}
