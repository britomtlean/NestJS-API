// src/products/products.controller.ts
import {
  Controller,
  Post,
  Get,
  Body,
  UploadedFile,
  UseInterceptors,
  Put,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';

//Diretórios
import { join } from 'path';

//JWT
import { AuthGuard } from '@nestjs/passport';

//Upload
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

//Importações de class
import { ProdutosService } from './produtos.service';
import { CriarProdutoDto } from './dto/criarProduto.dto';

@Controller('produtos')
@UseGuards(AuthGuard('jwt'))
export class ProdutosController {
  constructor(private readonly produtosService: ProdutosService) {}

  /**********************************CARREGAR TODOS PRODUTOS******************************** */
  @Get()
  selectAllProdutos() {
    return this.produtosService.selectAllProdutos();
  }

  /**********************************BAIXAR QUANTIDADE ESTOQUE *********************************** */
  @Put('baixa/:id')
  baixaQuantidadeEstoque(
    @Param('id') id: string,
    @Body('quantidade') quantidade: number,
  ) {
    return this.produtosService.updateBaixaQuantidadeEstoque(
      Number(id),
      quantidade,
    );
  }

  /**********************************ENTRADA QUANTIDADE ESTOQUE *********************************** */
  @Put('entrada/:id')
  entradaQuantidadeEstoque(
    @Param('id') id: string,
    @Body('quantidade') quantidade: number,
  ) {
    return this.produtosService.updateEntradaQuantidadeEstoque(
      Number(id),
      quantidade,
    );
  }

  /*****************************CADASTRA PRODUTO E SALVA IMAGEM********************************** */

  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: join(__dirname, '../../../public/uploads'), // caminho absoluto,
        filename: (req, file, cb) => {
          const name = Date.now() + extname(file.originalname);
          cb(null, name);
        },
      }),
    }),
  )

  //Cadastra os dados recebidos
  create(
    @Body() dto: CriarProdutoDto,
    @UploadedFile() image: Express.Multer.File,
  ) {
    return this.produtosService.insertProduto(dto, image.filename);
  }

  /****************************DELETAR PRODUTO ************************ */
  @Delete('deletar/:id')
  deleteProduto(@Param('id') id: string) {
    return this.produtosService.deleteProduto(Number(id));
  }
}
