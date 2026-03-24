import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEnum, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { AccessType, AccessAction } from '@prisma/client';

export class AccessItemDto {
  @ApiProperty({ enum: AccessType }) @IsEnum(AccessType) accessType: AccessType;
  @ApiProperty({ enum: AccessAction }) @IsEnum(AccessAction) action: AccessAction;
  @ApiProperty() @IsString() itemId: string;
}

export class SetAccessDto {
  @ApiProperty({ type: [AccessItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AccessItemDto)
  items: AccessItemDto[];
}
