import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from '../users/dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // 1. On cherche l'utilisateur
    const user = await this.usersService.findOneByEmail(email);

    // 2. Si l'utilisateur n'existe pas, on arrête tout
    if (!user) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    // 3. On compare les mots de passe
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    // 4. Si tout est bon, on génère le Token
    return {
      accessToken: this.jwtService.sign({ userId: user.id }),
    };
  }
}