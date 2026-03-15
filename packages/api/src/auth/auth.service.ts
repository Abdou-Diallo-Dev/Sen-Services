import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { generateOtp, hashPassword, signAccessToken, verifyOtp, verifyPassword } from '@senservices/auth';
import { PrismaService } from '../common/prisma.service';
import { LoginDto, OtpDto, RegisterDto } from './dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(input: RegisterDto) {
    const exists = await this.prisma.client.user.findUnique({ where: { phone: input.phone } });
    if (exists) throw new BadRequestException('Téléphone déjà utilisé');

    const user = await this.prisma.client.user.create({
      data: {
        name: input.name,
        phone: input.phone,
        email: input.email,
        password: hashPassword(input.password),
        role: input.role
      }
    });

    const otp = generateOtp(user.phone);
    return { userId: user.id, otpPreview: otp };
  }

  async login(input: LoginDto) {
    const user = await this.prisma.client.user.findUnique({ where: { phone: input.phone } });
    if (!user || !verifyPassword(input.password, user.password)) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const token = signAccessToken(
      { sub: user.id, role: user.role, phone: user.phone },
      process.env.JWT_SECRET ?? 'dev-secret'
    );

    return { accessToken: token, user };
  }

  verifyPhone(input: OtpDto) {
    if (!verifyOtp(input.phone, input.code)) {
      throw new BadRequestException('OTP invalide');
    }

    return { verified: true };
  }

  forgotPassword(phone: string) {
    const otp = generateOtp(phone);
    return { sent: true, otpPreview: otp };
  }
}
