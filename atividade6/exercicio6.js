class Aluno {
  constructor(nome, nota1, nota2) {
    this.nome = nome;
    this.nota1 = nota1;
    this.nota2 = nota2;
  }

  calcularMedia() {
    let media = (this.nota1 + this.nota2) / 2;

    if (media >= 7) {
      console.log("Aprovado");
    } else {
      console.log("Reprovado");
    }
  }
}

let aluno = new Aluno("Carlos", 8, 6);
aluno.calcularMedia();