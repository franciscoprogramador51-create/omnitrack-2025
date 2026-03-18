import { db } from './index'; 
import { products } from './schema';

async function cadastrarPrimeiroProduto() {
  console.log("📡 Conectando ao OmniTrack no Supabase...");
  
  try {
    await db.insert(products).values({
      name: "Leitor RFID Biométrico - Alpha 1",
      price: 250.00,
      quantity: 5
    });

    console.log("✅ Missão cumprida! Produto visível no radar.");
  } catch (error) {
    console.error("❌ Falha na conexão:", error);
  }
  process.exit(0);
}

cadastrarPrimeiroProduto();