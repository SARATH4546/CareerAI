import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { ConfigModule } from '@nestjs/config';
import { ProfileModule } from '../profile/profile.module';

@Module({
  imports: [ConfigModule, ProfileModule],
  controllers: [AiController],
  providers: [AiService],
})
export class AiModule { }
