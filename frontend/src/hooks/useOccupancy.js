import { useState, useEffect, useCallback } from 'react';
import apiClient from '../api/apiClient';

const POLL_INTERVAL = 30_000;

export function useOccupancy() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    try {
      const res = await apiClient.get('/api/occupancy');
      setData(res.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
    const id = setInterval(fetch, POLL_INTERVAL);
    return () => clearInterval(id);
  }, [fetch]);

  return { data, loading, error, refresh: fetch };
}
