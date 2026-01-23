import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  // Simulamos base de datos con un array
  private users: User[] = [];
  private idCounter = 1;

  // Crear nuevo usuario
  create(userData: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      id: this.idCounter++,
      ...userData,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  /**
   * Busca un usuario por su correo electrónico.
   * Útil para el proceso de Login.
   */
  findByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email);
  }

  /**
   * Busca un usuario por su ID único.
   */
  findById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }

  /**
   * Retorna la lista de usuarios, pero elimina el campo 'contrasena'
   * de cada objeto por seguridad.
   */
  findAll(): Omit<User, 'password'>[] {
    return this.users.map(({ password, ...rest }) => rest);
  }
}