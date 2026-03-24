import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { RequestsModule } from './requests/requests.module';
import { DemographicsModule } from './demographics/demographics.module';
import { CatalogModule } from './catalog/catalog.module';
import { AccessModule } from './access/access.module';
import { PreviewModule } from './preview/preview.module';
import { AuditModule } from './audit/audit.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    UsersModule,
    RequestsModule,
    DemographicsModule,
    CatalogModule,
    AccessModule,
    PreviewModule,
    AuditModule,
    NotificationsModule,
  ],
})
export class AppModule {}
