import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthenticatedRequest, AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, ResetPasswordDto } from './auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register') register(@Body() input: RegisterDto) { return this.auth.register(input); }
  @Post('login') login(@Body() input: LoginDto) { return this.auth.login(input); }
  @Post('reset-password') resetPassword(@Body() input: ResetPasswordDto) { return this.auth.resetPassword(input); }

  @UseGuards(AuthGuard)
  @Get('me')
  me(@Req() request: AuthenticatedRequest) { return { studentId: request.user.studentId }; }
}
