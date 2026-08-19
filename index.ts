import readLine from "readline-sync";
import { Livro } from "./scr/models/Livro.js";

const ObjProduto = new Livro("Lego Marvel", 10);

console.log(ObjProduto.getTitulo);
console.log(ObjProduto.getPaginas);

ObjProduto.setTitulo = readLine.question("Digite o novo titulo do seu livro: ");
ObjProduto.setPaginas = readLine.questionFloat("Digite o novo numero de paginas: ");