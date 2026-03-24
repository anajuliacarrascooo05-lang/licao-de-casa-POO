class Carro {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidade = 0;
  }

  acelerar() {
    this.velocidade += 10;
  }

  frear() {
    this.velocidade -= 5;
  }

  mostrarVelocidade() {
    console.log(`Velocidade: ${this.velocidade} km/h`);
  }
}

let carro = new Carro("Toyota", "Corolla");

carro.acelerar();
carro.acelerar();
carro.frear();
carro.mostrarVelocidade();