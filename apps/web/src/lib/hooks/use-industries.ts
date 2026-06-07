"use client";

import { useQuery } from "@tanstack/react-query";
import type { IndustryChain } from "@/lib/types";

export interface IndustryListItem {
  id: string;
  name: string;
  nameEn: string | null;
  templateId: string | null;
  sortOrder: number;
  updatedAt: string | null;
  chain: IndustryChain;
}

export interface IndustryDetail {
  id: string;
  name: string;
  nameEn: string | null;
  templateId: string | null;
  notes: string | null;
  chain: IndustryChain;
  updatedAt: string | null;
}

export interface CompanyWithMetrics {
  symbol: string;
  name: string;
  role: string;
  marketShare: number | null;
  segmentId: string;
  segmentName: string;
  metrics: {
    price: number;
    changePct: number;
    marketCap: number;
    peRatioTTM: number;
    pbRatio: number;
    turnoverRate: number;
  } | null;
}

export function useIndustryList() {
  return useQuery<IndustryListItem[]>({
    queryKey: ["industries"],
    queryFn: async () => {
      const res = await fetch("/api/industries");
      if (!res.ok) throw new Error("Failed to fetch industries");
      return res.json();
    },
  });
}

export function useIndustryDetail(id: string) {
  return useQuery<IndustryDetail>({
    queryKey: ["industries", id],
    queryFn: async () => {
      const res = await fetch(`/api/industries/${id}`);
      if (!res.ok) throw new Error("Failed to fetch industry");
      return res.json();
    },
    enabled: !!id,
  });
}

export function useIndustryCompanies(id: string) {
  return useQuery<CompanyWithMetrics[]>({
    queryKey: ["industries", id, "companies"],
    queryFn: async () => {
      const res = await fetch(`/api/industries/${id}/companies`);
      if (!res.ok) throw new Error("Failed to fetch companies");
      return res.json();
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}
