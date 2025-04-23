// import { Test, TestingModule } from '@nestjs/testing';
// import { JwtService } from '@nestjs/jwt';
// import { AuthService } from '../modules/auth/auth.service';
// import { UsersRepository } from '../modules/users/users.repository';
// import * as bcrypt from 'bcrypt';
// import { UsersService } from 'src/modules/users/users.service';
// import { UserSignUpDTO } from '../modules/users/userSignUp.DTO';
// import { User } from 'src/entities/users.entity';

// describe('authService', () => {
//     let authService: AuthService;

//     const mockUser: Partial<User> = {
//         email: 'gabrielamigo@example.com',
//         password: 'Clave123%%',
//         name: 'Gabriel Amigo',
//         isAdmin: false,

//     }

//     beforeEach(async () => {
//         const mockUserService: Partial<UsersRepository> = {
//           getUserByEmail: (email: string) => Promise.resolve(undefined),
//           createUser: (
//             user: Omit<UserSignUpDTO, 'confirmPassword'>,
//           ): Promise<UserSignUpDTO> =>
//             Promise.resolve({
//               ...user,
//               isAdmin: false,
//               id: '38a7374d-bd18-4664-a29a-aca6674cfd04',
//             }),
//         };

//         const module = await Test.createTestingModule({
//           providers: [
//             AuthService,
//             JwtService,
//             { provide: UsersRepository, useValue: mockUserService },
//           ],
//         }).compile();

//         const authService = module.get<AuthService>(AuthService);
//     });

// it('Create an instance of AuthService', async () => {
//     expect(authService).toBeDefined();
// });

// it('Creates a new user', async () => {
//     const user = await authService.userSignUp(mockUser)
//     expect(user).toBeDefined();
//     expect(user.password).not-LessThanOrEqual(mockUser.password)
// });

// it('Intenta crear un nuevo usuario cuando ya hay nu email ya existe', async () => {

// });

// it('SignIn debe retornar un error if password is invalid', async () => {
//     mockUsersService.getUserByEmail = (email: string) =>
//         Promise.resolve(mockUser as User)
//     try {
//         await authService.signIn(mockUser.email, 'INVALID PASSWORD')
//     } catch (error) {
//         expect(error.message.toEqual('Invalid Password');
//     }

// });

// it('SignIn return an error if user does not exist', async () => {
//     try {
//         await authService.userLogin(mockUser.email, mockUser.password)
//     } catch (error) {
//         expect(error.message.toEqual('Not valid Credentials');
//     }

// });

// it('SignIn return an object with the message and a token uif the user is donud tha password is valid (datos de otro modulo)', async () => {
//    const mockUser2 = {...mockUser, password: await bcrypt.hash(mockUser.password,10)};
//    mockUsersService.getUserByEmail = (email: string) =>
//     Promise.resolve(mockUser as User)

//     const response = await authService.userLogin(
//         mockUser.email, mockUser.password)
//     )}
//     try {
//         await authService.userLogin(mockUser.email, mockUser.password)
//     } catch (error) {
//         expect(error.message.toEqual('Not valid Credentials');
//     }

// });

// }
