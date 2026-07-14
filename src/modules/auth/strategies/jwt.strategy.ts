import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { JwtPayload } from '../../../common/types/jwt-payload.type';
import { UsersService } from '../../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('jwt.secret') || 'portfolio_super_secret_access_key_2026_!',
    });
  }

  async validate(payload: JwtPayload) {
    // Check if user is active and not deleted
    const user = await this.usersService.findOne(payload.sub);
    if (!user || !user.is_active || user.is_deleted) {
      throw new UnauthorizedException('User account is inactive or deleted');
    }
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}
