import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddNotificationDto } from './dto/notification.dto';

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async getForRequest(requestId: string) {
    return this.prisma.requestNotification.findMany({ where: { requestId } });
  }

  async add(requestId: string, dto: AddNotificationDto) {
    const request = await this.prisma.request.findUnique({ where: { id: requestId } });
    if (!request) throw new NotFoundException(`Request not found: ${requestId}`);
    return this.prisma.requestNotification.create({ data: { requestId, ...dto } });
  }

  async remove(id: string) {
    return this.prisma.requestNotification.delete({ where: { id } });
  }

  async setAll(requestId: string, recipients: AddNotificationDto[]) {
    await this.prisma.requestNotification.deleteMany({ where: { requestId } });
    return this.prisma.$transaction(
      recipients.map((r) => this.prisma.requestNotification.create({ data: { requestId, ...r } })),
    );
  }
}
