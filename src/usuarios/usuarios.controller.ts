import { Controller, Get } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios') //Cria o endereço principal de rota /usuarios
export class UsuariosController {
  //Classe para criação de rotas
  constructor(private service: UsuariosService) {} // Injeção de dependencia, cria um objeto que recebera os dados da classe UsuariosService

  @Get() //Sinaliza que será uma rota get
  findAll() {
    //Método para carregar os dados da tabela
    return this.service.findAll(); //retorna o objeto com todos os dados da tabela por meio da classe UsuariosService
  }
}
