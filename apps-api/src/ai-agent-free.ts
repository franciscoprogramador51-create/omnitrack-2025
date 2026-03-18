import { db } from './db/index';
import { products } from './db/schema';
import Groq from "groq-sdk";
import * as dotenv from 'dotenv';

dotenv.config();

// Inicializa a IA Gratuita
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function relatórioMilitarEstoque() {
  console.log("📡 Conectando ao Banco de Dados Supabase...");
  
  try {
    // 1. Busca os produtos reais que você cadastrou
    const estoque = await db.select().from(products);
    const dadosParaIA = JSON.stringify(estoque);

    console.log("🤖 Solicitando análise estratégica para o Sargento Digital...");

    // 2. Envia os dados para a IA da Groq processar
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Você é o Sargento Digital do OmniTrack 2026. 
          Sua missão é analisar o inventário e responder com disciplina militar. 
          Dados reais do estoque: ${dadosParaIA}`
        },
        { role: "user", content: "Sargento, faça um resumo do nosso inventário atual e informe se estamos prontos para a missão." }
      ],
      model: "llama-3.3-70b-versatile",
    });

    console.log("\n--- RELATÓRIO DO SARGENTO DIGITAL ---");
    console.log(completion.choices[0]?.message?.content);
    console.log("-------------------------------------\n");

  } catch (error) {
    console.error("❌ Falha na missão:", error);
  }
  process.exit(0);
}

relatórioMilitarEstoque();