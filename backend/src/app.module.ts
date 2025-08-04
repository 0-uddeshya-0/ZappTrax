import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CareersModule } from './careers/careers.module';
import { RoadmapsModule } from './roadmaps/roadmaps.module';
import { AIModule } from './ai/ai.module';
import { GamificationModule } from './gamification/gamification.module';
import { ComplianceModule } from './compliance/compliance.module';
import { MentorsModule } from './mentors/mentors.module';
import { InstitutionsModule } from './institutions/institutions.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    CareersModule,
    RoadmapsModule,
    AIModule,
    GamificationModule,
    ComplianceModule,
    MentorsModule,
    InstitutionsModule,
  ],
})
export class AppModule {}