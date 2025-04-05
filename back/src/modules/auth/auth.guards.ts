import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';

function validateRequest(request: Request): boolean {
  const authHeader = request.headers.authorization;
  if (!authHeader) {
    return false;
  }
  const authParts = authHeader.split(':');
  const email = authParts[1].slice(1);
  const password = authParts[2];

  if (
    authParts.length !== 3 ||
    authParts[0] !== 'Basic' ||
    authParts[1].charAt(0) !== ' ' ||
    !email ||
    !password
  ) {
    return false;
  } else {
    return true;
  }
}

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request: Request = context.switchToHttp().getRequest();
    return validateRequest(request);
  }
}
