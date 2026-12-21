import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { LoginDto, RegisterDto, ResetPasswordDto } from './auth.dto';
import { Student, StudentDocument } from './student.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Student.name) private readonly students: Model<StudentDocument>,
    private readonly jwt: JwtService,
  ) {}

  async register(input: RegisterDto) {
    try {
      await this.students.create({
        studentId: input.studentId,
        password: await bcrypt.hash(input.password, 12),
        secretPin: await bcrypt.hash(input.secretPin, 12),
      });
      return { success: true, message: 'สมัครสำเร็จ เข้าสู่ระบบได้เลย' };
    } catch (error) {
      if ((error as { code?: number }).code === 11000) throw new ConflictException('รหัสนักศึกษานี้อยู่ในระบบแล้ว');
      throw error;
    }
  }

  async login(input: LoginDto) {
    const student = await this.students.findOne({ studentId: input.studentId });
    if (!student || !(await bcrypt.compare(input.password, student.password))) {
      throw new UnauthorizedException('ข้อมูลผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
    const token = await this.jwt.signAsync({ studentId: student.studentId });
    return { success: true, token };
  }

  async resetPassword(input: ResetPasswordDto) {
    const student = await this.students.findOne({ studentId: input.studentId });
    if (!student) throw new UnauthorizedException('รหัสลับ (PIN) ไม่ถูกต้อง');
    const isHashed = /^\$2[aby]\$/.test(student.secretPin);
    const pinMatches = isHashed
      ? await bcrypt.compare(input.secretPin, student.secretPin)
      : student.secretPin === input.secretPin;
    if (!pinMatches) throw new UnauthorizedException('รหัสลับ (PIN) ไม่ถูกต้อง');

    await this.students.updateOne(
      { studentId: input.studentId },
      {
        $set: {
          password: await bcrypt.hash(input.newPassword, 12),
          secretPin: isHashed ? student.secretPin : await bcrypt.hash(input.secretPin, 12),
        },
      },
    );
    return { success: true, message: 'รีเซ็ตรหัสผ่านสำเร็จ' };
  }
}
