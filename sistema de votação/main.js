const fs = require("fs");

const { rl, perguntar, lerOpcao } = require("./utils");
const { mostrarCandidatos, mostrarResultados, mostrarVencedor } = require("./interface");
const { votar, verificarEmpate } = require("./votacao");

// 💾 SALVAR HISTÓRICO COM VOTOS REAIS
function salvarHistorico(votos) {
  const caminho = "candidatos.json";

  let dados = { historico: [] };

  if (fs.existsSync(caminho)) {
    const conteudo = fs.readFileSync(caminho, "utf-8");
    dados = JSON.parse(conteudo);
  }

  // transforma votos em formato JSON desejado
  const candidatosFormatados = Object.keys(votos).map(nome => ({
    Name: nome,
    Votes: votos[nome]
  }));

  dados.historico.push({
    data: new Date().toISOString().split("T")[0],
    candidatos: candidatosFormatados
  });

  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

async function obterCandidatos() {
  const candidatos = [];

  console.log("📌 Cadastro de candidatos (digite 'fim' para encerrar)");

  while (true) {
    const nome = await perguntar("Nome do candidato: ");

    if (nome.toLowerCase() === "fim") break;

    if (!nome) {
      console.log("❌ Nome vazio.");
    } else if (candidatos.includes(nome)) {
      console.log("❌ Já cadastrado.");
    } else {
      candidatos.push(nome);
    }
  }

  if (candidatos.length < 2) {
    console.log("❌ Precisa de pelo menos 2 candidatos.");
    return obterCandidatos();
  }

  return candidatos;
}

async function main() {
  console.log("🗳️ SISTEMA DE VOTAÇÃO ELETRÔNICA\n");

  const candidatos = await obterCandidatos();

  let votos = await votar(
    candidatos,
    lerOpcao,
    mostrarCandidatos,
    perguntar
  );

  mostrarResultados(votos);

  let empatados = verificarEmpate(votos);

  if (empatados.length > 1) {
    console.log("\n⚠️ EMPATE! SEGUNDO TURNO\n");

    votos = await votar(
      empatados,
      lerOpcao,
      mostrarCandidatos,
      perguntar
    );

    mostrarResultados(votos);
    empatados = verificarEmpate(votos);
  }

  const vencedor = empatados[0];
  mostrarVencedor(vencedor);

  // 💾 SALVA NO JSON COM Name e Votes
  salvarHistorico(votos);

  console.log("\n💾 Histórico salvo em candidatos.json");

  rl.close();
}

main();