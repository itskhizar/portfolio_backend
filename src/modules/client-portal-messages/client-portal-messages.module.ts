import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientPortalMessagesService } from './client-portal-messages.service';
import { ClientPortalMessagesController } from './client-portal-messages.controller';
import { ClientPortalMessage } from './entities/client-portal-message.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClientPortalMessage, User])],
  controllers: [ClientPortalMessagesController],
  providers: [ClientPortalMessagesService],
  exports: [ClientPortalMessagesService],
})
export class ClientPortalMessagesModule {}
