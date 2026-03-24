import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async getForRequest(requestId: string) {
    return this.prisma.auditLog.findMany({
      where: { requestId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getForUser(userId: string) {
    return this.prisma.auditLog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async log(data: { requestId?: string; userId?: string; action: string; details?: any; createdBy?: string }) {
    return this.prisma.auditLog.create({ data });
  }
}
