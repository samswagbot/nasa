import { useState } from "react";
import type { ApiResponse } from "../types";

export function useNeoData() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchByDate(date: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/neo?date=${date}`);
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed (${res.status})`);
      }
      const json = (await res.json()) as ApiResponse;
      setData(json);
    } catch (e) {
      setData(null);
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return { data, loading, error, fetchByDate };
}
