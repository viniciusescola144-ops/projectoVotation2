const { validarID, ehSim, ehNao } = require("./utils");

function iniciarVotos(candidatos) {
  const votos = {};
  candidatos.forEach(c => votos[c] = 0);
  return votos;
}

async function votar(candidatos, lerOpcao, mostrarCandidatos, perguntar) {
  const votos = iniciarVotos(candidatos);
  const idsUsados = new Set();

  while (true) {
    console.log("\n🔐 Identificação do eleitor");
    console.log("(Digite 'fim' para encerrar votação)");

    let id;

    while (true) {
      id = await perguntar("Digite seu ID: ");

      if (id.toLowerCase() === "fim") return votos;

      if (!validarID(id)) {
        console.log("❌ ID inválido! Use formato Ba + 4 números.");
        continue;
      }

      if (idsUsados.has(id)) {
        console.log("❌ Este ID já votou!");
        continue;
      }

      idsUsados.add(id);
      break;
    }

    mostrarCandidatos(candidatos);

    const opcao = await lerOpcao(candidatos.length);
    const escolhido = candidatos[opcao - 1];

    votos[escolhido]++;

    while (true) {
      const resposta = await perguntar("\nDeseja continuar votação? (s/n): ");

      if (ehSim(resposta)) break;
      if (ehNao(resposta)) return votos;

      console.log("❌ Responda com 's/sim' ou 'n/não'.");
    }
  }
}

function verificarEmpate(votos) {
  const max = Math.max(...Object.values(votos));
  return Object.keys(votos).filter(c => votos[c] === max);
}

module.exports = {
  votar,
  verificarEmpate
};