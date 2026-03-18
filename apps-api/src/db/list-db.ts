import { db } from './index'; 
import { products } from './schema';

async function listarEstoque() {
  console.log("🔍 Consultando o estoque do OmniTrack...");
  
  try {
    // Comando do Drizzle para buscar tudo na tabela
    const estoque = await db.select().from(products);

    if (estoque.length === 0) {
      console.log("⚠️ O estoque está vazio.");
    } else {
      console.table(estoque); // Formata os dados em uma tabela bonita no terminal
      console.log(`✅ Total de itens encontrados: ${estoque.length}`);
    }
  } catch (error) {
    console.error("❌ Erro na varredura:", error);
  }
  process.exit(0);
}

listarEstoque();