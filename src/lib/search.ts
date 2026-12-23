import { PublicMedicine } from "@/types/database";

function similarity(a: string, b: string): number {
  const s1 = a.toLowerCase();
  const s2 = b.toLowerCase();
  if (s1 === s2) return 1;
  if (s1.includes(s2) || s2.includes(s1)) return 0.9;

  const len1 = s1.length;
  const len2 = s2.length;
  if (len1 === 0 || len2 === 0) return 0;

  const dp: number[][] = Array.from({ length: len1 + 1 }, () =>
    Array(len2 + 1).fill(0)
  );
  for (let i = 0; i <= len1; i++) dp[i][0] = i;
  for (let j = 0; j <= len2; j++) dp[0][j] = j;

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  return 1 - dp[len1][len2] / Math.max(len1, len2);
}

export function searchMedicinesLocal(
  medicines: PublicMedicine[],
  query: string,
  category: string,
  page: number,
  pageSize: number
): { items: PublicMedicine[]; total: number; totalPages: number } {
  const trimmed = query.trim().toLowerCase();

  let filtered = medicines;
  if (category && category !== "All") {
    filtered = filtered.filter((m) => m.category === category);
  }

  if (trimmed) {
    const scored = filtered
      .map((med) => {
        const fields = [
          med.brand_name,
          med.generic_name,
          med.salt_composition,
          med.manufacturer_name,
        ];
        if (fields.some((f) => f.toLowerCase().includes(trimmed))) {
          return { med, score: 1 };
        }
        const bestTokenScore = fields
          .flatMap((f) => f.toLowerCase().split(/\s+/))
          .reduce((best, token) => Math.max(best, similarity(token, trimmed)), 0);
        return { med, score: bestTokenScore };
      })
      .filter((entry) => entry.score >= 0.58)
      .sort((a, b) => b.score - a.score);

    filtered = scored.map((s) => s.med);
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    totalPages,
  };
}
