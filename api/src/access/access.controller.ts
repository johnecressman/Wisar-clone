import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AccessService } from './access.service';
import { SetAccessDto } from './dto/set-access.dto';

@ApiTags('access')
@Controller('requests/:requestId/access')
export class AccessController {
  constructor(private readonly accessService: AccessService) {}

  @Get()
  @ApiOperation({ summary: 'Get all access items for a request' })
  getForRequest(@Param('requestId') requestId: string) {
    return this.accessService.getForRequest(requestId);
  }

  @Put()
  @ApiOperation({ summary: 'Replace all access items for a request' })
  setForRequest(@Param('requestId') requestId: string, @Body() dto: SetAccessDto) {
    return this.accessService.setForRequest(requestId, dto);
  }

  @Delete(':itemId')
  @ApiOperation({ summary: 'Remove a single access item' })
  removeItem(@Param('itemId') itemId: string) {
    return this.accessService.removeItem(itemId);
  }
}
