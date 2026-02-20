// src/products/dto/create-product.dto.ts
import { IsString, IsNumber, isNumber } from 'class-validator';

export class CriarProdutoDto {
  @IsString()
  nome: string;

  @IsNumber()
  preco: number;

  @IsString()
  descricao: string;

  @IsNumber()
  estoque: number;
}
