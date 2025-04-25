import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Role } from '../modules/auth/roles.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    // Si no hay roles requeridos, se permite el acceso
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    //console.log('usuario en roles.guard:', user);

    const hasRole = () =>
      requiredRoles.some((role) => user?.roles?.includes(role));

    console.log('rolesrequeridos y hasRole:', requiredRoles, hasRole());

    if (!hasRole()) {
      throw new ForbiddenException(
        'You do not have permission and are not allowed to access this route',
      );
    }

    return true;
  }
}
