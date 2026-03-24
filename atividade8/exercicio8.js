class Usuario {
  #senha;

  constructor(nome, senha) {
    this.nome = nome;
    this.#senha = senha;
  }

  verificarSenha(senhaDigitada) {
    if (senhaDigitada === this.#senha) {
      console.log("Acesso permitido");
    } else {
      console.log("Senha incorreta");
    }
  }
}

let user = new Usuario("Ana", "1234");

user.verificarSenha("1234");
user.verificarSenha("0000");