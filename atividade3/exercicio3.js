class ContaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    this.saldo += valor;
  }

  sacar(valor) {
    if (valor > this.saldo) {
      console.log("Saldo insuficiente!");
    } else {
      this.saldo -= valor;
    }
  }

  verSaldo() {
    console.log(`Saldo: R$ ${this.saldo}`);
  }
}

let conta = new ContaBancaria("Ana", 100);

conta.depositar(50);
conta.sacar(30);
conta.verSaldo();