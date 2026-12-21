import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

export type AuthenticatedRequest = Request & { user: { studentId: string } };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.cookies?.studentId;
    if (!token) throw new UnauthorizedException('กรุณาเข้าสู่ระบบ');
    try {
      const payload = await this.jwt.verifyAsync<{ studentId: string }>(token);
      if (!/^\d{10}$/.test(payload.studentId)) throw new Error('Invalid session');
      request.user = { studentId: payload.studentId };
      return true;
    } catch {
      throw new UnauthorizedException('กรุณาเข้าสู่ระบบใหม่');
    }
  }
}
