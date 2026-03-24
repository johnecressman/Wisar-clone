import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpsertDemographicsDto } from './dto/upsert-demographics.dto';

@Injectable()
export class DemographicsService {
  constructor(private readonly prisma: PrismaService) {}

  async findByRequest(requestId: string) {
    return this.prisma.requestDemographics.findUnique({ where: { requestId } });
  }

  async upsert(requestId: string, dto: UpsertDemographicsDto) {
    const request = await this.prisma.request.findUnique({ where: { id: requestId } });
    if (!request) throw new NotFoundException(`Request not found: ${requestId}`);

    return this.prisma.requestDemographics.upsert({
      where: { requestId },
      create: { requestId, ...dto },
      update: { ...dto },
    });
  }

  async delete(requestId: string) {
    return this.prisma.requestDemographics.delete({ where: { requestId } });
  }
}
