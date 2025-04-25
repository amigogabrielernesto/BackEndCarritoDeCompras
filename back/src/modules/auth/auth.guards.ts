import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    if (typeof request.headers['authorization'] !== 'string') {
      throw new UnauthorizedException(
        'You must be Logged In or Authorization missing',
      );
    }
    const authHeader = request.headers['authorization'];

    if (typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Invalid or missing authorization header',
      );
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new UnauthorizedException('Bearer token not found');
    }

    if (typeof process.env.JWT_SECRET !== 'string') {
      throw new UnauthorizedException(
        'Invalid or missing configuration of the secret Phrase',
      );
    }
    const fraseSecreta: string = process.env.JWT_SECRET;

    try {
      const jwtService = new JwtService({ secret: fraseSecreta });
      const payload = await jwtService.verify(token);
      //console.log('1ra payload:', payload);
      payload.iat = new Date(payload.iat * 1000);
      payload.exp = new Date(payload.exp * 1000);
      request.user = payload;
      //console.log('request.user y 2do payload:', request.user, payload);
      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid Token: ', err);
    }
  }
}
