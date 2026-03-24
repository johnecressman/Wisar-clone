import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AccessType } from '@prisma/client';

@Injectable()
export class PreviewService {
  constructor(private readonly prisma: PrismaService) {}

  async generatePreview(requestId: string) {
    const request = await this.prisma.request.findUnique({
      where: { id: requestId },
      include: {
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
      },
    });

    if (!request) throw new NotFoundException(`Request not found: ${requestId}`);

    const warnings: string[] = [];

    // Demographics diff
    const demographicsDiff = this.buildDemographicsDiff(request.user, request.demographics);

    // Access diff grouped by type
    const accessDiff = this.buildAccessDiff(request.accessItems);

    // Validation warnings
    if (!request.demographics) {
      warnings.push('Demographics have not been filled out.');
    } else {
      if (!request.demographics.firstName) warnings.push('First name is required.');
      if (!request.demographics.lastName) warnings.push('Last name is required.');
      if (!request.demographics.userType) warnings.push('User type is required.');
    }

    if (request.accessItems.length === 0 && request.requestType !== 'DELETE') {
      warnings.push('No access items have been selected.');
    }

    return {
      requestId,
      requestType: request.requestType,
      status: request.status,
      demographicsDiff,
      accessDiff,
      notifications: request.notifications,
      warnings,
      canSubmit: warnings.filter((w) => w.includes('required')).length === 0,
    };
  }

  private buildDemographicsDiff(currentUser: any, demographics: any) {
    if (!demographics) return null;

    const fields = [
      'firstName', 'lastName', 'middleInitial', 'workPhone', 'extension',
      'facilitator', 'costCenter', 'companyCode', 'jobTitle', 'userType',
      'isEmployee', 'userId', 'comments',
    ];

    return fields.map((field) => ({
      field,
      current: currentUser?.[field] ?? null,
      requested: demographics[field] ?? null,
      changed: currentUser?.[field] !== demographics[field],
    }));
  }

  private buildAccessDiff(accessItems: any[]) {
    const groups: Record<string, { adds: any[]; removes: any[] }> = {
      [AccessType.APPLICATION]: { adds: [], removes: [] },
      [AccessType.APPLICATION_CLASS]: { adds: [], removes: [] },
      [AccessType.DATA_SHARE]: { adds: [], removes: [] },
      [AccessType.PUBLIC_FOLDER]: { adds: [], removes: [] },
      [AccessType.MAIL_LIST]: { adds: [], removes: [] },
    };

    for (const item of accessItems) {
      const label = this.getItemLabel(item);
      const entry = { id: item.id, label, raw: item };
      if (item.action === 'ADD') {
        groups[item.accessType].adds.push(entry);
      } else {
        groups[item.accessType].removes.push(entry);
      }
    }

    return groups;
  }

  private getItemLabel(item: any): string {
    if (item.application) return item.application.name;
    if (item.applicationClass) return item.applicationClass.name;
    if (item.dataShare) return item.dataShare.name;
    if (item.publicFolder) return item.publicFolder.name;
    if (item.mailList) return item.mailList.name;
    return 'Unknown';
  }
}
