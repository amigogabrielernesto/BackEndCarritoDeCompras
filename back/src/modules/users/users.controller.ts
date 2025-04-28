/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Put,
  Delete,
  Param,
  Query,
  Body,
  HttpCode,
  UseGuards,
  ParseUUIDPipe,
  Req,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User as UserEntity } from '../../entities/users.entity';
import { AuthGuard } from '../auth/auth.guards';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UserPutDTO } from './userPut.DTO';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @HttpCode(200)
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Paginated report with Users created in the DB' })
  @ApiResponse({ status: 404, description: 'No users defined in the database' })
  getUsers(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number,
  ) {
    // ya estan convertidos a numerico console.log('page', page, 'y limit', limit);
    return this.usersService.getUsers(page, limit);
  }

  @Get('superadmin')
  @HttpCode(200)
  @Roles(Role.SuperAdmin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Ruta de prueba para saber si la persona que esta logueada es SuperAdmin o no.',
  })
  getAdmin(): string {
    return 'You are here because you are a  SUPER-SUPER-Admnistrator!!!!';
  }

  @Get(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Report with all users created in the DB' })
  getUserById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Omit<UserEntity, 'password' | 'isAdmin'>> {
    return this.usersService.getUserById(id);
  }

  //=====================================================
  @Put('promote/:id')
  @HttpCode(200)
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'End Point to promote User into Admin' })
  promotoToAdmin(@Param('id', ParseUUIDPipe) id: string): Promise<string> {
    return this.usersService.promoteToAdmin(id);
  }
  //=====================================================

  @Put(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Modify users data' })
  modifyUserById(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() user: UserPutDTO,
    @Req() req: Request,
  ): Promise<string> {
    return this.usersService.modifyUserById(id, user, req);
  }

  @Delete(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deletion of User' })
  deleteUserById(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request,
  ): Promise<string> {
    return this.usersService.deleteUserById(id, req);
  }
}
