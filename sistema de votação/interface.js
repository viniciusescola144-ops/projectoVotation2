function mostrarCandidatos(candidatos) {
  console.log("\n📋 Candidatos:");
  console.log("-".repeat(30));

  candidatos.forEach((c, i) => {
    console.log(`${i + 1}. ${c}`);
  });

  console.log("-".repeat(30));
}

function mostrarResultados(votos) {
  console.log("\n📊 Resultado:");
  console.log("-".repeat(30));

  for (const candidato in votos) {
    console.log(`${candidato.padEnd(20)} | ${votos[candidato]} votos`);
  }

  console.log("-".repeat(30));
}

function mostrarVencedor(vencedor) {
  console.log("\n🏆 VENCEDOR");
  console.log("=".repeat(30));
  console.log(`👉 ${vencedor}`);
  console.log("=".repeat(30));
}

module.exports = {
  mostrarCandidatos,
  mostrarResultados,
  mostrarVencedor
};