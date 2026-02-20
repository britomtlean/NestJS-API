/*CÓDIGO PARA VALIDAÇÃO DE TOKEN JWT

PassportStrategy - MÉTODO QUE CHAMA CLASSE PARA AUTENTICAÇÃO
Strategy - CLASSE QUE DEFINE AUTENTICAÇÃO JWT

*/

import { Injectable, UnauthorizedException } from '@nestjs/common';

//Validação de token
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), //EXTRAI O TOKEN DO HEADER
      secretOrKey: process.env.JWT_SECRET as string, //RECEBE A CHAVE JWT PARA VALIDAÇÃO
    });
  }

  async validate(payload: any) {
    const usuario = await this.prisma.usuarios.findUnique({
      where: { id: payload.sub },
      select: {
        id: true,
        nome: true,
      },
    });

    if (!usuario) {
      throw new UnauthorizedException();
    }

    return usuario;
  }
}
