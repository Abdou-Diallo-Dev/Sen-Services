import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, OtpDto, RegisterDto } from './dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('verify-phone')
  verifyPhone(@Body() dto: OtpDto) {
    return this.authService.verifyPhone(dto);
  }

  @Post('forgot-password')
  forgotPassword(@Body('phone') phone: string) {
    return this.authService.forgotPassword(phone);
  }
}
