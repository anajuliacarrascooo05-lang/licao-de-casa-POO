class Veiculo {
  constructor(marca, ano) {
    this.marca = marca;
    this.ano = ano;
  }

  info() {
    console.log(`Marca: ${this.marca}, Ano: ${this.ano}`);
  }
}

class Carro extends Veiculo {
  constructor(marca, ano, portas) {
    super(marca, ano);
    this.portas = portas;
  }
}

class Moto extends Veiculo {
  constructor(marca, ano, cilindradas) {
    super(marca, ano);
    this.cilindradas = cilindradas;
  }
}

let carro2 = new Carro("Honda", 2020, 4);
let moto = new Moto("Yamaha", 2022, 600);

carro2.info();
moto.info();