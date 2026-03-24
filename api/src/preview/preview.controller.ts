import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PreviewService } from './preview.service';

@ApiTags('preview')
@Controller('requests/:requestId/preview')
export class PreviewController {
  constructor(private readonly previewService: PreviewService) {}

  @Get()
  @ApiOperation({ summary: 'Generate preview diff for a request' })
  getPreview(@Param('requestId') requestId: string) {
    return this.previewService.generatePreview(requestId);
  }
}
