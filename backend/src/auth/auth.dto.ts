import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString() @Matches(/^\d{10}$/) studentId: string;
  @IsString() @MinLength(6) @MaxLength(200) password: string;
  @IsString() @Matches(/^\d{4}$/) secretPin: string;
}

export class LoginDto {
  @IsString() @Matches(/^\d{10}$/) studentId: string;
  @IsString() @MinLength(1) @MaxLength(200) password: string;
}

export class ResetPasswordDto {
  @IsString() @Matches(/^\d{10}$/) studentId: string;
  @IsString() @Matches(/^\d{4}$/) secretPin: string;
  @IsString() @MinLength(6) @MaxLength(200) newPassword: string;
}
