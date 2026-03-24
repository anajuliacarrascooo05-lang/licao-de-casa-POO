class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

class Carrinho {
  constructor() {
    this.produtos = [];
  }

  adicionarProduto(produto) {
    this.produtos.push(produto);
  }

  mostrarCarrinho() {
    this.produtos.forEach(p => {
      console.log(`${p.nome} - R$ ${p.preco}`);
    });
  }

  calcularTotal() {
    let total = 0;

    for (let p of this.produtos) {
      total += p.preco;
    }

    console.log(`Total da compra: R$ ${total}`);
  }
}

let p1 = new Produto("Camisa", 50);
let p2 = new Produto("Calça", 100);

let carrinho = new Carrinho();

carrinho.adicionarProduto(p1);
carrinho.adicionarProduto(p2);

carrinho.mostrarCarrinho();
carrinho.calcularTotal();