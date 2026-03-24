import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CatalogService } from './catalog.service';

@ApiTags('catalog')
@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get()
  @ApiOperation({ summary: 'Get all catalog data' })
  getAll() {
    return this.catalogService.getAll();
  }

  @Get('applications')
  @ApiOperation({ summary: 'List all applications' })
  getApplications() {
    return this.catalogService.getApplications();
  }

  @Get('application-classes')
  @ApiOperation({ summary: 'List all application classes' })
  getApplicationClasses() {
    return this.catalogService.getApplicationClasses();
  }

  @Get('data-shares')
  @ApiOperation({ summary: 'List all data shares' })
  getDataShares() {
    return this.catalogService.getDataShares();
  }

  @Get('public-folders')
  @ApiOperation({ summary: 'List all public folders / shared mail' })
  getPublicFolders() {
    return this.catalogService.getPublicFolders();
  }

  @Get('mail-lists')
  @ApiOperation({ summary: 'List all mail lists' })
  getMailLists() {
    return this.catalogService.getMailLists();
  }

  @Get('job-titles')
  @ApiOperation({ summary: 'List reference job titles' })
  getJobTitles() {
    return this.catalogService.getJobTitles();
  }

  @Get('user-types')
  @ApiOperation({ summary: 'List reference user types' })
  getUserTypes() {
    return this.catalogService.getUserTypes();
  }
}
