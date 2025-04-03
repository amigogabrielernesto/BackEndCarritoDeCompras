/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable prettier/prettier */
import { Injectable,  NotFoundException, BadRequestException } from "@nestjs/common";
import { User } from "./user.interface";
import { Auth } from "../auth/auth.interface";

@Injectable()
export class UsersRepository {
    private nextId = 6; 

    private users: User[] = [
      {
        id: 1,
        email: "juan.perez@example.com",
        name: "Juan Pérez",
        password: "securePass123",
        address: "Calle Falsa 123",
        phone: "+54 9 11 1234-5678",
        country: "Argentina",
        city: "Buenos Aires"
      },
      {
        id: 2,
        email: "maria.lopez@example.com",
        name: "María López",
        password: "mariaSecure2024",
        address: "Av. Siempre Viva 742",
        phone: "+34 600 123 456",
        country: "España",
        city: "Madrid"
      },
      {
        id: 3,
        email: "carlos.gomez@example.com",
        name: "Carlos Gómez",
        password: "carlosSuperClave",
        address: "Rua das Flores 56",
        phone: "+55 11 99876-5432",
        country: "Brasil",
        city: "São Paulo"
      },
      {
        id: 4,
        email: "ana.torres@example.com",
        name: "Ana Torres",
        password: "anaPass789",
        address: "Main Street 101",
        phone: "+1 305-555-9876",
        country: "Estados Unidos",
        city: "Miami"
      },
      {
        id: 5,
        email: "roberto.martinez@example.com",
        name: "Roberto Martínez",
        password: "robertoClave999",
        address: "Calle Central 50",
        phone: "+52 55 1234-5678",
        country: "Estados Unidos",
        city: "Miami"
      }
    ];
          
    async getUsers(): Promise<Omit<User, 'password'>[]> {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      return this.users.map(({ password, ...userWithoutPassword }) => userWithoutPassword);
    };

    async getById(id: number): Promise<Omit<User, 'password'>> {
      const usuario = this.users.find(user => user.id === id);
      if (!usuario) {
        throw new NotFoundException(`❌ Usuario con ID ${id} no encontrado`);
      }
      const { password, ...userWithoutPassword } = usuario;
      return userWithoutPassword;
    }
        
    async createUser(user: Omit<User, 'id'>): Promise<number> {
      const newUser = { id: this.nextId, ...user };
      this.users.push(newUser);
      this.nextId++;
      return newUser.id;
    }
    
    async putById(id: number, userData: Partial<User>): Promise<number> {
      const indice = this.users.findIndex(user => user.id === id);
      if (indice === -1) {
        throw new NotFoundException(`❌ Usuario con ID ${id} no encontrado`);
      }
      
      this.users[indice] = { ...this.users[indice], ...userData };
      return this.users[indice].id;
    }
    
    async deleteById(id: number): Promise<number> {
      const indice =  this.users.findIndex(user => user.id === id);
      console.log(indice)
      if (indice === -1) {
        throw new NotFoundException(`❌ Usuario con ID ${id} no encontrado`);
      }
  
      this.users.splice(indice, 1); 
      return this.users[indice].id;;
    }

    async userLogin(auth: Auth): Promise<boolean> {
      const usuario = this.users.find(user => user.email === auth.email && user.password === auth.password);
      if (!usuario) {
        throw new BadRequestException('❌ Credenciales inválidas');
      }
      return true;
    }
}
