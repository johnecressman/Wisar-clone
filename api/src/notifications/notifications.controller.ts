import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { AddNotificationDto } from './dto/notification.dto';

@ApiTags('notifications')
@Controller('requests/:requestId/notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get notification recipients for a request' })
  getForRequest(@Param('requestId') requestId: string) {
    return this.notificationsService.getForRequest(requestId);
  }

  @Post()
  @ApiOperation({ summary: 'Add a notification recipient' })
  add(@Param('requestId') requestId: string, @Body() dto: AddNotificationDto) {
    return this.notificationsService.add(requestId, dto);
  }

  @Put()
  @ApiOperation({ summary: 'Replace all notification recipients' })
  setAll(@Param('requestId') requestId: string, @Body() recipients: AddNotificationDto[]) {
    return this.notificationsService.setAll(requestId, recipients);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove a notification recipient' })
  remove(@Param('id') id: string) {
    return this.notificationsService.remove(id);
  }
}
