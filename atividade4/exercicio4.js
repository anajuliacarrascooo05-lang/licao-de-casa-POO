class Animal {
  constructor(nome) {
    this.nome = nome;
  }

  falar() {
    console.log("Som genérico");
  }
}

class Cachorro extends Animal {
  falar() {
    console.log("Au Au");
  }
}

class Gato extends Animal {
  falar() {
    console.log("Miau");
  }
}

let dog = new Cachorro("Tobby");
let cat = new Gato("Bilu");

dog.falar();
cat.falar();