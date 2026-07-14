import { Injectable, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { UsersService } from '../users/users.service';
import { PasswordResetToken } from './entities/password-reset-token.entity';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { UserRole } from '../../common/enums';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
    @InjectRepository(PasswordResetToken)
    private tokenRepository: Repository<PasswordResetToken>,
  ) {}

  async validateUser(loginDto: LoginDto): Promise<any> {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (user && !user.is_deleted && user.is_active) {
      const isMatch = await bcrypt.compare(loginDto.password, user.password_hash);
      if (isMatch) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password_hash, ...result } = user;
        return result;
      }
    }
    return null;
  }

  async login(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      firstLoginComplete: user.first_login_complete,
    };

    const accessToken = this.jwtService.sign(payload as any, {
      secret: this.configService.get<string>('jwt.secret') ?? 'portfolio_super_secret_access_key_2026_!',
      expiresIn: (this.configService.get<string>('jwt.accessExpiration') ?? '15m') as any,
    });

    const refreshToken = this.jwtService.sign(payload as any, {
      secret: this.configService.get<string>('jwt.refreshSecret') ?? 'portfolio_super_secret_refresh_key_2026_!',
      expiresIn: (this.configService.get<string>('jwt.refreshExpiration') ?? '7d') as any,
    });

    await this.usersService.setLastLogin(user.id);

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      user,
    };
  }

  async refresh(userPayload: any) {
    const user = await this.usersService.findOne(userPayload.userId);
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      firstLoginComplete: user.first_login_complete,
    };

    const accessToken = this.jwtService.sign(payload as any, {
      secret: this.configService.get<string>('jwt.secret') ?? 'portfolio_super_secret_access_key_2026_!',
      expiresIn: (this.configService.get<string>('jwt.accessExpiration') ?? '15m') as any,
    });

    return {
      access_token: accessToken,
    };
  }

  async changePassword(userId: string, changePasswordDto: ChangePasswordDto): Promise<void> {
    const user = await this.usersService.findOne(userId);
    // Directly check hash as usersService.findOne excludes it
    const dbUser = await this.usersService.findByEmail(user.email);
    if (!dbUser) {
      throw new NotFoundException('User not found');
    }

    const isMatch = await bcrypt.compare(changePasswordDto.currentPassword, dbUser.password_hash);
    if (!isMatch) {
      throw new BadRequestException('Incorrect current password');
    }

    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(changePasswordDto.newPassword, salt);

    await this.usersService.update(userId, {
      password: changePasswordDto.newPassword,
      is_active: true, // ensure they stay active
    });

    // Mark first login as complete
    if (!user.first_login_complete) {
      dbUser.first_login_complete = true;
      await this.usersService.update(userId, { first_login_complete: true } as any);
    }
  }

  async generateForgotPasswordToken(email: string): Promise<string> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('User with this email not found');
    }

    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1); // 1 hour expiration

    const resetToken = this.tokenRepository.create({
      user_id: user.id,
      token,
      expires_at: expiresAt,
    });

    await this.tokenRepository.save(resetToken);
    return token;
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto): Promise<void> {
    const resetToken = await this.tokenRepository.findOne({
      where: { token: resetPasswordDto.token, is_used: false },
    });

    if (!resetToken) {
      throw new BadRequestException('Invalid or already used password reset token');
    }

    if (resetToken.expires_at < new Date()) {
      throw new BadRequestException('Password reset token has expired');
    }

    await this.usersService.update(resetToken.user_id, {
      password: resetPasswordDto.newPassword,
    });

    resetToken.is_used = true;
    await this.tokenRepository.save(resetToken);
  }
}
