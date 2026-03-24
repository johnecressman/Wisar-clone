import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  async getApplications() {
    return this.prisma.application.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  }

  async getApplicationClasses() {
    return this.prisma.applicationClass.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  }

  async getDataShares() {
    return this.prisma.dataShare.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  }

  async getPublicFolders() {
    return this.prisma.publicFolder.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  }

  async getMailLists() {
    return this.prisma.mailList.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  }

  async getJobTitles() {
    return this.prisma.referenceJobTitle.findMany({ where: { isActive: true }, orderBy: { label: 'asc' } });
  }

  async getUserTypes() {
    return this.prisma.referenceUserType.findMany({ where: { isActive: true }, orderBy: { label: 'asc' } });
  }

  async getAll() {
    const [applications, applicationClasses, dataShares, publicFolders, mailLists, jobTitles, userTypes] =
      await Promise.all([
        this.getApplications(),
        this.getApplicationClasses(),
        this.getDataShares(),
        this.getPublicFolders(),
        this.getMailLists(),
        this.getJobTitles(),
        this.getUserTypes(),
      ]);
    return { applications, applicationClasses, dataShares, publicFolders, mailLists, jobTitles, userTypes };
  }
}
