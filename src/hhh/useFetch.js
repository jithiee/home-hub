import { useEffect, useState } from 'react';
import api from '../services/api';

export const useFetch = (url, initialValue = []) => {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    let ignore = false;
    setLoading(true);
    api
      .get(url)
      .then((response) => {
        if (!ignore) setData(response.data);
      })
      .catch(() => {
        if (!ignore) setError('Something went wrong');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
};
