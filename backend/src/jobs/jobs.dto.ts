import { IsIn, IsNumber, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateJobDto {
  @IsString() @MinLength(3) @MaxLength(50) title: string;
  @IsString() @MinLength(2) @MaxLength(120) location: string;
  @IsString() @MinLength(5) @MaxLength(3000) desc: string;
  @Type(() => Number) @IsNumber() @Min(1) @Max(1000000) price: number;
  @IsString() @Matches(/^0\d{9}$/) contact: string;
  @IsString() @IsIn(['เงินสด', 'ออนไลน์', 'เลี้ยงข้าว']) payment: string;
}
