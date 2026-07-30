import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as path from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { appConfig } from './config/app.config';
import { jwtConfig } from './config/jwt.config';
import { databaseConfig, ipv4Lookup, sanitizeDatabaseUrl, getSanitizedDbConfig } from './config/database.config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { EmailModule } from './modules/email/email.module';
import { EmailTemplatesModule } from './modules/email-templates/email-templates.module';
import { ProfileModule } from './modules/profile/profile.module';
import { SkillsModule } from './modules/skills/skills.module';
import { ServiceCategoriesModule } from './modules/service-categories/service-categories.module';
import { ServicesModule } from './modules/services/services.module';
import { PortfolioProjectsModule } from './modules/portfolio-projects/portfolio-projects.module';
import { JourneyModule } from './modules/journey/journey.module';
import { DevStrategyModule } from './modules/dev-strategy/dev-strategy.module';
import { ProjectRequestsModule } from './modules/project-requests/project-requests.module';
import { ClientProjectsModule } from './modules/client-projects/client-projects.module';
import { ClientPortalMessagesModule } from './modules/client-portal-messages/client-portal-messages.module';
import { InvoicesModule } from './modules/invoices/invoices.module';
import { AnalyticsEventsModule } from './modules/analytics-events/analytics-events.module';
import { BlogPostsModule } from './modules/blog-posts/blog-posts.module';
import { ProjectReviewsModule } from './modules/project-reviews/project-reviews.module';
import { ContactMessagesModule } from './modules/contact-messages/contact-messages.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { QualificationsModule } from './modules/qualifications/qualifications.module';
import { UploadsModule } from './modules/uploads/uploads.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, jwtConfig, databaseConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const rawUrl = process.env.DATABASE_URL;
        const sanitizedUrl = sanitizeDatabaseUrl(rawUrl);
        const dbFallback = getSanitizedDbConfig();
        const dbCfg = configService.get('database') as any;

        return {
          type: 'postgres',
          ...(sanitizedUrl
            ? {
                url: sanitizedUrl,
                ssl: { rejectUnauthorized: false },
              }
            : {
                host: dbCfg?.host || dbFallback.host,
                port: dbCfg?.port || dbFallback.port,
                username: dbCfg?.username || dbFallback.username,
                password: dbCfg?.password || dbFallback.password,
                database: dbCfg?.database || dbFallback.database,
                ssl: { rejectUnauthorized: false },
              }),
          extra: {
            lookup: ipv4Lookup,
            ssl: { rejectUnauthorized: false },
          },
          entities: [
            path.join(__dirname, './modules/**/*.entity{.ts,.js}'),
            path.join(__dirname, './modules/**/*.entities{.ts,.js}'),
          ],
          synchronize: false, // disabled — schema is up-to-date; use migrations for changes
          logging: configService.get<string>('app.env') === 'development',
          retryAttempts: 5,
          retryDelay: 3000,
          connectTimeoutMS: 10000,
        };
      },
    }),
    AuthModule,
    UsersModule,
    EmailModule,
    EmailTemplatesModule,
    ProfileModule,
    SkillsModule,
    ServiceCategoriesModule,
    ServicesModule,
    PortfolioProjectsModule,
    JourneyModule,
    DevStrategyModule,
    ProjectRequestsModule,
    ClientProjectsModule,
    ClientPortalMessagesModule,
    InvoicesModule,
    AnalyticsEventsModule,
    BlogPostsModule,
    ProjectReviewsModule,
    ContactMessagesModule,
    NotificationsModule,
    QualificationsModule,
    UploadsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
