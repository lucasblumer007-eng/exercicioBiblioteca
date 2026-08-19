export class Livro {
    titulo;
    paginas;
    constructor(titulo, paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }
    get getTitulo() {
        return this.titulo;
    }
    get getPaginas() {
        return this.paginas;
    }
    set setTitulo(novoTitulo) {
        if (!novoTitulo) {
            console.log("O titulo nao pode estar em branco!");
            return;
        }
        this.titulo = novoTitulo;
        console.log("\n Titulo registrado com sucesso!");
    }
    set setPaginas(novaPaginas) {
        if (novaPaginas < 0) {
            console.log("\n As paginas nao podem ser menor que 0!");
            return;
        }
        this.paginas = novaPaginas;
        console.log("\n Paginas registrado com sucesso!");
    }
}
