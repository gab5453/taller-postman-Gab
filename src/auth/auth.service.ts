import { 
  Injectable, 
  ConflictException, 
  UnauthorizedException, 
  NotFoundException 
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  /**
   * REGISTRO DE USUARIO
   */
  async register(registerDto: RegisterDto) {
    // 1. Verifica que el email no exista
    const userExists = this.usersService.findByEmail(registerDto.email);
    if (userExists) {
      throw new ConflictException('El correo electrónico ya está registrado');
    }

    // 2. Hashea la contraseña (10 rondas de sal es el estándar)
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    // 3. Crea el usuario con la contraseña encriptada
    const newUser = this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    // 4. Retorna usuario sin contraseña (Seguridad)
    const { password, ...result } = newUser;
    return {
      message: 'Usuario registrado exitosamente',
      user: result,
    };
  }

  /**
   * LOGIN DE USUARIO
   */
  async login(loginDto: LoginDto) {
    // 1. Busca usuario por email
    const user = this.usersService.findByEmail(loginDto.email);
    
    // 2. Verifica si el usuario existe y si la contraseña coincide
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // 3. Genera token JWT
    const payload = { sub: user.id, email: user.email, name: user.name };

    // 4. Retornamos el token de acceso
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }

  /**
   * OBTENER PERFIL
   */
  getProfile(userId: number) {
    const user = this.usersService.findById(userId);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    // Retornamos el perfil limpio (sin contraseña)
    const { password, ...result } = user;
    return result;
  }
}