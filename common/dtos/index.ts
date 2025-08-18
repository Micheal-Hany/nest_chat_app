import { IsInt, IsOptional, IsString, IsIn, Min, Max } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 10;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiPropertyOptional({ enum: ['ASC', 'DESC'], default: 'DESC' })
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}

export class BaseResponseDto {
  @ApiPropertyOptional()
  success: boolean;

  @ApiPropertyOptional()
  timestamp: string;

  @ApiPropertyOptional()
  path: string;
}

export class SuccessResponseDto<T> extends BaseResponseDto {
  success: true = true;  // initializer satisfies TS
  data: T;
}

export class ErrorResponseDto extends BaseResponseDto {
  success: false = false;  // initializer satisfies TS
  error: {
    message: string;
    statusCode: number;
    details?: any;
  };
}

export class IdParamDto {
  @ApiPropertyOptional()
  @IsString()
  id: string;
}

export class SearchDto extends PaginationDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  q?: string;
}