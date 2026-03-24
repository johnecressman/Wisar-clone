import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AuditService } from './audit.service';

@ApiTags('audit')
@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get('requests/:requestId')
  @ApiOperation({ summary: 'Get audit log for a request' })
  getForRequest(@Param('requestId') requestId: string) {
    return this.auditService.getForRequest(requestId);
  }

  @Get('users/:userId')
  @ApiOperation({ summary: 'Get audit log for a user' })
  getForUser(@Param('userId') userId: string) {
    return this.auditService.getForUser(userId);
  }
}
