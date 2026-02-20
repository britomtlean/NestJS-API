import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CriarProdutoDto } from './dto/criarProduto.dto';

@Injectable()
export class ProdutosService {
  constructor(private readonly prisma: PrismaService) {}

  /**************************SELECT FROM***************************** */
  selectAllProdutos() {
    return this.prisma.produtos.findMany();
  }

  /****************************INSERT INTO*********************** */

  async insertProduto(dto: CriarProdutoDto, imageName: string) {
    return this.prisma.produtos.create({
      data: {
        produto_produtos: dto.nome,
        valor_produtos: Number(dto.preco),
        descricao_produtos: dto.descricao,
        estoque_produtos: Number(dto.estoque),
        imagem_produtos: imageName,
      },
    });
  }

  /******************************UPDATE *****************************************/

  async updateBaixaQuantidadeEstoque(id: number, quantidade: number) {
    return this.prisma.produtos.update({
      where: { id_produtos: id },
      data: { estoque_produtos: { decrement: quantidade } },
    });
  }

  async updateEntradaQuantidadeEstoque(id: number, quantidade: number) {
    return this.prisma.produtos.update({
      where: { id_produtos: id },
      data: { estoque_produtos: { increment: quantidade } },
    });
  }

  /********************************DELETE ******************************** */

  async deleteProduto(id: number) {
    return this.prisma.produtos.delete({
      where: { id_produtos: id }
    });
  }
}
