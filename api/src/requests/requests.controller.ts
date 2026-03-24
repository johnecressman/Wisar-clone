import { Controller, Get, Post, Put, Delete, Patch, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';

@ApiTags('requests')
@Controller('requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Get()
  @ApiOperation({ summary: 'List all requests' })
  findAll() {
    return this.requestsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get request by ID' })
  findOne(@Param('id') id: string) {
    return this.requestsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new provisioning request' })
  create(@Body() dto: CreateRequestDto) {
    return this.requestsService.create(dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update request status' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateRequestDto) {
    return this.requestsService.updateStatus(id, dto);
  }

  @Post(':id/submit')
  @ApiOperation({ summary: 'Submit a request' })
  submit(@Param('id') id: string) {
    return this.requestsService.submit(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a draft request' })
  delete(@Param('id') id: string) {
    return this.requestsService.delete(id);
  }
}
