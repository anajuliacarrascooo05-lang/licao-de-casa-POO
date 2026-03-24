class Livro {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
  }
}

let livros = [
  new Livro("Verity", "Colleen Hoover"),
  new Livro("A Paciente Silenciosa", "Alex Michaelides"),
  new Livro("O Senhor dos Anéis", "J.R.R. Tolkien")
];

for (let livro of livros) {
  console.log(`Livro: ${livro.titulo} - Autor: ${livro.autor}`);
}