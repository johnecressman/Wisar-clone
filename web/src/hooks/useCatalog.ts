'use client';

import { useState, useEffect } from 'react';
import { catalogApi } from '@/lib/api';
import type { CatalogData } from '@/types';

export function useCatalog() {
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    catalogApi
      .getAll()
      .then(setCatalog)
      .catch((e) => setError(e?.response?.data?.message ?? e.message))
      .finally(() => setLoading(false));
  }, []);

  return { catalog, loading, error };
}
