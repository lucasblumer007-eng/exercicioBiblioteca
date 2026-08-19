export class Livro {
    private titulo: string;
    private paginas: number;

    constructor (titulo:string, paginas: number){
        this.titulo = titulo;
        this.paginas = paginas;
    }

     get getTitulo(): string{
        return this.titulo;
    }

    get getPaginas(): number {
        return this.paginas;
    }

    set setTitulo(novoTitulo:string) {
        if(!novoTitulo){
            console.log("O titulo nao pode estar em branco!");
            return;
        }
            this.titulo = novoTitulo;
            console.log("\n Titulo registrado com sucesso!");
    }

     set setPaginas(novaPaginas:number) {
        if (novaPaginas < 0) {
            console.log("\n As paginas nao podem ser menor que 0!");
            return;
        }
        this.paginas = novaPaginas;
        console.log("\n Paginas registrado com sucesso!");
    }
}