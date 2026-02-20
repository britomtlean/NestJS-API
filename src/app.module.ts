import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

//Prisma
import { PrismaModule } from './prisma/prisma.module';

//Modulos Criados
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { ProdutosModule } from './produtos/produtos.module';

//Acesso a pastas publicas
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ChatGateway } from './chat/chat.gateway';

@Module({
  imports: [
    PrismaModule,
    UsuariosModule,
    AuthModule,
    ProdutosModule,
    ServeStaticModule.forRoot({
      //modulo para criar uma pasta com acesso publico
      rootPath: join(__dirname, '..', '../public/uploads'), //Diretorio da pasta publica
      serveRoot: '/image', // URL da rota
    }),
  ],
  controllers: [AppController],
  providers: [AppService, ChatGateway],
})
export class AppModule {}
