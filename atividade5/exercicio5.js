class Produto {
  constructor(nome, preco, quantidade) {
    this.nome = nome;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  calcularTotal() {
    return this.preco * this.quantidade;
  }
}

let produto = new Produto("Camisa", 50, 3);
console.log(`Total: R$ ${produto.calcularTotal()}`);