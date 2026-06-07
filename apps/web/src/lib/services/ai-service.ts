import type { IndustryChain } from "@/lib/types";
import { db } from "@/lib/db";
import { industries } from "@/lib/db/schema";
import { like } from "drizzle-orm";

interface ChainGenerator {
  generate(industryName: string): Promise<IndustryChain | null>;
}

class DBChainGenerator implements ChainGenerator {
  async generate(name: string): Promise<IndustryChain | null> {
    const row = db
      .select()
      .from(industries)
      .where(like(industries.name, `%${name}%`))
      .get();
    if (!row) return null;
    return JSON.parse(row.chainData) as IndustryChain;
  }
}

class LLMChainGenerator implements ChainGenerator {
  async generate(_name: string): Promise<IndustryChain | null> {
    throw new Error("LLM chain generation not yet implemented");
  }
}

export function createChainGenerator(): ChainGenerator {
  if (process.env.AI_ENABLED === "true") {
    return new LLMChainGenerator();
  }
  return new DBChainGenerator();
}
