import { Controller, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DemographicsService } from './demographics.service';
import { UpsertDemographicsDto } from './dto/upsert-demographics.dto';

@ApiTags('demographics')
@Controller('requests/:requestId/demographics')
export class DemographicsController {
  constructor(private readonly demographicsService: DemographicsService) {}

  @Get()
  @ApiOperation({ summary: 'Get demographics for a request' })
  findOne(@Param('requestId') requestId: string) {
    return this.demographicsService.findByRequest(requestId);
  }

  @Put()
  @ApiOperation({ summary: 'Create or update request demographics' })
  upsert(@Param('requestId') requestId: string, @Body() dto: UpsertDemographicsDto) {
    return this.demographicsService.upsert(requestId, dto);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete request demographics' })
  delete(@Param('requestId') requestId: string) {
    return this.demographicsService.delete(requestId);
  }
}
