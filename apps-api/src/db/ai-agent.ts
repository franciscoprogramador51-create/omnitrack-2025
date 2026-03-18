import { db } from './db/index';
import { products } from './db/schema';
import { OpenAI } from 'openai';
import * as dotenv from 'dotenv';

dotenv.config();

// Configura o "Cérebro" da IA
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Você vai precisar da sua chave da OpenAI no .env
});

async function perguntarParaIA(pergunta: string) {
  console.log(`🤖 IA Processando a missão: "${pergunta}"`);

  // 1. A IA lê o banco de dados primeiro
  const estoqueAtual = await db.select().from(products);
  const dadosFormatados = JSON.stringify(estoqueAtual);

  // 2. A IA recebe os dados e a pergunta do usuário
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini", // Ou o modelo que você preferir
    messages: [
      { role: "system", content: `Você é o Assistente do OmniTrack 2026. Seu estoque atual é: ${dadosFormatados}. Responda de forma clara e profissional.` },
      { role: "user", content: pergunta }
    ],
  });

  console.log("\n--- RESPOSTA DA IA ---");
  console.log(response.choices[0].message.content);
  console.log("----------------------\n");
  process.exit(0);
}

// TESTE: Pergunte algo sobre o seu estoque!
perguntarParaIA("Quais itens temos no estoque e qual o valor total investido?");