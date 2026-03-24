import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class UpsertDemographicsDto {
  @ApiProperty() @IsNotEmpty() @IsString() firstName: string;
  @ApiProperty() @IsNotEmpty() @IsString() lastName: string;
  @ApiPropertyOptional() @IsOptional() @IsString() middleInitial?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() workPhone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() extension?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() facilitator?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() costCenter?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() companyCode?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() jobTitle?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() userType?: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isEmployee?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsString() userId?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() comments?: string;
}
