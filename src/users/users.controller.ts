import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Permite crear un usuario directamente (útil para pruebas)
  @Post()
  create(@Body() createUserDto: Omit<User, 'id' | 'fechaRegistro'>) {
    return this.usersService.create(createUserDto);
  }

  // Lista todos los usuarios (sin mostrar contraseñas)
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // Busca un usuario específico por ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findById(+id); // Cambiamos findOne por findById
  }
}