import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';
import { RequestStatus } from '@prisma/client';

const REQUEST_INCLUDE = {
  user: true,
  demographics: true,
  accessItems: {
    include: {
      application: true,
      applicationClass: true,
      dataShare: true,
      publicFolder: true,
      mailList: true,
    },
  },
  notifications: true,
  auditLogs: { orderBy: { createdAt: 'desc' as const }, take: 20 },
};

@Injectable()
export class RequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.request.findMany({
      include: REQUEST_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const req = await this.prisma.request.findUnique({ where: { id }, include: REQUEST_INCLUDE });
    if (!req) throw new NotFoundException(`Request not found: ${id}`);
    return req;
  }

  async create(dto: CreateRequestDto) {
    return this.prisma.request.create({
      data: {
        requestType: dto.requestType,
        userId: dto.userId,
      },
      include: REQUEST_INCLUDE,
    });
  }

  async updateStatus(id: string, dto: UpdateRequestDto) {
    await this.findOne(id);
    const data: any = { status: dto.status };
    if (dto.status === RequestStatus.SUBMITTED) data.submittedAt = new Date();
    return this.prisma.request.update({ where: { id }, data, include: REQUEST_INCLUDE });
  }

  async submit(id: string) {
    await this.findOne(id);
    return this.prisma.request.update({
      where: { id },
      data: { status: RequestStatus.SUBMITTED, submittedAt: new Date() },
      include: REQUEST_INCLUDE,
    });
  }

  async delete(id: string) {
    await this.findOne(id);
    return this.prisma.request.delete({ where: { id } });
  }
}
