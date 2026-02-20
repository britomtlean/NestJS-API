import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class UsuariosService //Classe que usa o PrismaService para acessar os dados da tabela
{
  
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.usuarios.findMany();
  }
}
