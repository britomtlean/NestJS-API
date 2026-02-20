// src/auth/auth.service.ts
import {
  Injectable,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
  Post,
} from '@nestjs/common';

//DATABASE
import { PrismaService } from '../prisma/prisma.service';

//DTO
import { LoginDto } from './dto/login.dto/login.dto';

//AUTENTICAÇÃO
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  /**************************************************************CADASTRO********************************************************** */

  async cadastrar(data: any) {
    //desfragmentação
    const { nome, cpf, senha } = data;

    //Verifica se o CPF é inválido

    const cpfLimpo = cpf.trim();

    if (cpfLimpo == null || cpfLimpo == undefined || cpfLimpo == '') {
      throw new ConflictException('CPF inválido');
    }
    /******************************************************** */

    //Verificar se cpf já está cadastrado
    const userDB = await this.prisma.usuarios.findUnique({
      where: {
        cpf: cpfLimpo,
      },
    });

    if (userDB) {
      throw new ConflictException('CPF já cadastrado');
    }
    /************************************************************ */

    //Criptografia
    const salt = await bcrypt.genSalt(10);
    const hashSenha = await bcrypt.hash(senha, salt);
    /*********************************************************** */

    //INSERT na tabela
    const usuario = await this.prisma.usuarios.create({
      data: {
        nome,
        cpf,
        senha: hashSenha,
      },
    });

    const { senha: _, ...usuarioSemSenha } = usuario;
    return usuarioSemSenha;
  }
  /****************************************************** FIM DE CADASTRO ******************************************************* */

  /*************************************************** AUTENTICAÇÃO E GERAÇÃO DE TOKEN **********************************************************/
  async login(data: LoginDto) {
    console.log(data);

    const { cpf, senha } = data;

    //Verifica se o usuario existe
    const usuarioDB = await this.prisma.usuarios.findUnique({
      where: { cpf },
    });

    if (!usuarioDB) {
      throw new NotFoundException('Usuário não encontrado');
    }
    /************************************************************** */

    //Validação de senha
    const senhaConfere = await bcrypt.compare(senha, usuarioDB.senha);

    if (!senhaConfere) {
      throw new UnauthorizedException('Senha incorreta');
    }
    /************************************************************ */

    /**************Se a autenticação for valida ************************ */

    const payload = {
      sub: usuarioDB.id,
      nome: usuarioDB.nome,
    };

    const token = this.jwtService.sign(payload);

    return {
      token,
    };
  }
}
