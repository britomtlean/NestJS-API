//Modulos
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

//Rotas
import { AuthController } from './auth.controller';

//Services
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET as string,
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController], //Rotas
  providers: [AuthService, JwtStrategy], //Regras de negócios
  exports: [PassportModule, JwtModule],
})
export class AuthModule {}
