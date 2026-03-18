import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import path from 'path';
import { db } from './db/index';
import { products, logs } from './db/schema';
import { eq, desc } from 'drizzle-orm';
import Groq from "groq-sdk";
import * as dotenv from 'dotenv';

dotenv.config();

const app = Fastify();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.register(cors, { origin: true });

app.register(fastifyStatic, {
  root: path.join(process.cwd(), '../'),
  prefix: '/',
});

app.get('/', async (req, reply) => {
  return reply.sendFile('index.html');
});

// BUSCA HISTÓRICO
app.get('/historico', async () => {
  try {
    return await db.select().from(logs).orderBy(desc(logs.createdAt)).limit(10);
  } catch (e) { return []; }
});

// BUSCA ESTOQUE PURO
app.get('/estoque-puro', async () => {
  try {
    return await db.select().from(products);
  } catch (e) { return []; }
});

// RELATÓRIO IA
app.get('/relatorio-ia', async () => {
  try {
    const estoque = await db.select().from(products);
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: "Sargento Digital OmniTrack. Estoque: " + JSON.stringify(estoque) },
        { role: "user", content: "Resumo de prontidão." }
      ],
      model: "llama-3.3-70b-versatile",
    });
    return { relatorio: completion.choices[0]?.message?.content };
  } catch (e) { return { relatorio: "Erro no QG." }; }
});

// EXECUTAR ORDEM (CADASTRAR/BAIXA)
app.post('/cadastrar-ia', async (request, reply) => {
  try {
    const { comando } = request.body as { comando: string };
    const estoqueAtual = await db.select().from(products);

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: "Extraia name, price, quantity. Se for BAIXA, calcule (atual - pedido). Responda APENAS JSON puro. Estoque: " + JSON.stringify(estoqueAtual) },
        { role: "user", content: comando }
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }
    });

    const dados = JSON.parse(completion.choices[0]?.message?.content || "{}");
    const itemExistente = estoqueAtual.find(p => p.name.toLowerCase().includes(dados.name.toLowerCase()));

    if (itemExistente) {
      await db.update(products).set({ quantity: dados.quantity }).where(eq(products.id, itemExistente.id));
    } else {
      await db.insert(products).values(dados);
    }

    // REGISTRA LOG SEM TRAVAR A MISSÃO
    try {
      await db.insert(logs).values({
        action: itemExistente ? "BAIXA/UPDATE" : "CADASTRO",
        details: `Missão: ${comando} | Item: ${dados.name}`
      });
    } catch (e) { console.log("Erro ao salvar log."); }

    return { mensagem: "Ordem executada, Tenente!", entendido: dados };
  } catch (error) {
    console.error(error);
    return reply.status(500).send({ mensagem: "Falha na execução." });
  }
});

app.listen({ port: 4000, host: '0.0.0.0' }).then(() => {
  console.log("🚀 QG OMNITRACK OPERACIONAL EM http://localhost:4000");
});