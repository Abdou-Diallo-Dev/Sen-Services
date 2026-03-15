import { IsEmail, IsEnum, IsOptional, IsPhoneNumber, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  name!: string;

  @IsPhoneNumber('SN')
  phone!: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsEnum(['user', 'provider'])
  role!: 'user' | 'provider';
}

export class LoginDto {
  @IsPhoneNumber('SN')
  phone!: string;

  @IsString()
  password!: string;
}

export class OtpDto {
  @IsPhoneNumber('SN')
  phone!: string;

  @IsString()
  code!: string;
}
