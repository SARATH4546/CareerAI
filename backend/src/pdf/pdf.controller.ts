import { Controller, Post, Body, Res, UseGuards } from '@nestjs/common';
import { PdfService } from './pdf.service';
import type { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('pdf')
@ApiBearerAuth()
@Controller('pdf')
export class PdfController {
    constructor(private readonly pdfService: PdfService) { }
    // Trigger rebuild

    @UseGuards(JwtAuthGuard)
    @Post('generate')
    @ApiOperation({ summary: 'Generate and download career roadmap PDF' })
    async generatePdf(@Body() data: any, @Res() res: Response) {
        const buffer = await this.pdfService.generateRoadmapPdf(data);

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename=career-roadmap.pdf',
            'Content-Length': buffer.length,
        });

        res.end(buffer);
    }
}
