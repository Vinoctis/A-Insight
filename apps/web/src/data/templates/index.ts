import type { IndustryChain } from "@/lib/types";

import lithiumBattery from "./lithium-battery.json";
import photovoltaic from "./photovoltaic.json";
import semiconductor from "./semiconductor.json";

export const templates: Record<string, IndustryChain> = {
  "lithium-battery": lithiumBattery as IndustryChain,
  photovoltaic: photovoltaic as IndustryChain,
  semiconductor: semiconductor as IndustryChain,
};

export const templateList = Object.values(templates).map((t) => ({
  id: t.id,
  name: t.name,
  nameEn: t.nameEn,
  description: t.description,
  segmentCount: t.segments.length,
}));

export function getTemplate(id: string): IndustryChain | undefined {
  return templates[id];
}

export function findTemplateByName(name: string): IndustryChain | undefined {
  return Object.values(templates).find(
    (t) => t.name === name || t.nameEn.toLowerCase() === name.toLowerCase()
  );
}
