import type { IndustryChain } from "@/lib/types";
import { findTemplateByName } from "@/data/templates";

interface ChainGenerator {
  generate(industryName: string): Promise<IndustryChain | null>;
}

class TemplateChainGenerator implements ChainGenerator {
  async generate(name: string): Promise<IndustryChain | null> {
    return findTemplateByName(name) ?? null;
  }
}

class LLMChainGenerator implements ChainGenerator {
  async generate(_name: string): Promise<IndustryChain | null> {
    // TODO: Call LLM API (Claude/OpenAI/local) to generate structured chain data
    // Validate output with Zod schema before returning
    throw new Error("LLM chain generation not yet implemented");
  }
}

export function createChainGenerator(): ChainGenerator {
  if (process.env.AI_ENABLED === "true") {
    return new LLMChainGenerator();
  }
  return new TemplateChainGenerator();
}
