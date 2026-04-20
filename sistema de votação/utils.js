const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta) {
  return new Promise((resolve) => {
    rl.question(pergunta, (resposta) => resolve(resposta.trim()));
  });
}

function validarID(id) {
  return /^Ba\d{4}$/.test(id);
}

function ehSim(resposta) {
  return ["s", "sim", "y", "yes"].includes(resposta.toLowerCase());
}

function ehNao(resposta) {
  return ["n", "nao", "não", "no"].includes(resposta.toLowerCase());
}

async function lerOpcao(max) {
  while (true) {
    const entrada = await perguntar("Escolha o número do candidato: ");
    const numero = parseInt(entrada);

    if (!isNaN(numero) && numero >= 1 && numero <= max) {
      return numero;
    }

    console.log("❌ Opção inválida.");
  }
}

module.exports = {
  rl,
  perguntar,
  validarID,
  lerOpcao,
  ehSim,
  ehNao
};