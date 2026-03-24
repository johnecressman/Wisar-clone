import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SetAccessDto } from './dto/set-access.dto';
import { AccessType, AccessAction } from '@prisma/client';

@Injectable()
export class AccessService {
  constructor(private readonly prisma: PrismaService) {}

  async getForRequest(requestId: string) {
    return this.prisma.requestAccessItem.findMany({
      where: { requestId },
      include: {
        application: true,
        applicationClass: true,
        dataShare: true,
        publicFolder: true,
        mailList: true,
      },
    });
  }

  async setForRequest(requestId: string, dto: SetAccessDto) {
    const request = await this.prisma.request.findUnique({ where: { id: requestId } });
    if (!request) throw new NotFoundException(`Request not found: ${requestId}`);

    // Delete all existing and recreate
    await this.prisma.requestAccessItem.deleteMany({ where: { requestId } });

    const creates = dto.items.map((item) => this.buildAccessItem(requestId, item));
    return this.prisma.$transaction(creates.map((c) => this.prisma.requestAccessItem.create({ data: c, include: { application: true, applicationClass: true, dataShare: true, publicFolder: true, mailList: true } })));
  }

  async addItem(requestId: string, accessType: AccessType, action: AccessAction, itemId: string) {
    const request = await this.prisma.request.findUnique({ where: { id: requestId } });
    if (!request) throw new NotFoundException(`Request not found: ${requestId}`);

    const data = this.buildAccessItem(requestId, { accessType, action, itemId });
    return this.prisma.requestAccessItem.create({
      data,
      include: { application: true, applicationClass: true, dataShare: true, publicFolder: true, mailList: true },
    });
  }

  async removeItem(id: string) {
    return this.prisma.requestAccessItem.delete({ where: { id } });
  }

  private buildAccessItem(requestId: string, item: { accessType: AccessType; action: AccessAction; itemId: string }) {
    const base: any = { requestId, accessType: item.accessType, action: item.action };
    switch (item.accessType) {
      case AccessType.APPLICATION:
        base.applicationId = item.itemId;
        break;
      case AccessType.APPLICATION_CLASS:
        base.appClassId = item.itemId;
        break;
      case AccessType.DATA_SHARE:
        base.dataShareId = item.itemId;
        break;
      case AccessType.PUBLIC_FOLDER:
        base.publicFolderId = item.itemId;
        break;
      case AccessType.MAIL_LIST:
        base.mailListId = item.itemId;
        break;
      default:
        throw new BadRequestException(`Unknown access type: ${item.accessType}`);
    }
    return base;
  }
}
