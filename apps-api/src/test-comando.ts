async function enviarComando(texto: string) {
  console.log(`📡 Enviando ordem para o Sargento: "${texto}"`);

  try {
    const resposta = await fetch('http://localhost:3333/cadastrar-ia', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ comando: texto })
    });

    const dados = await resposta.json();
    console.log("\n--- RESPOSTA DO QUARTEL-GENERAL ---");
    console.log(dados.mensagem);
    console.log("IA Entendeu:", dados.entendido);
    console.log("------------------------------------\n");
  } catch (error) {
    console.error("❌ Falha na comunicação com o servidor:", error);
  }
}

// TESTE A MISSÃO AQUI:
enviarComando("Sargento, registre 10 Sensores de Presença a 85 reais cada");