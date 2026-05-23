import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./useAuth";

const useFetch = (endpoint, { isAuth = false, immediate = true } = {}) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const auth = useAuth(); // safer access

  const fetchData = useCallback(
    async (overrideEndpoint) => {
      const url = overrideEndpoint || endpoint;
      if (!url) return;

      setLoading(true);
      setError(null);

      try {
        const headers = {
          Accept: "application/json",
          "Content-Type": "application/json",
        };

        // auth header only if needed
        if (isAuth && auth?.getToken) {
          const token = auth.getToken();

          if (token) {
            headers.Authorization = `Bearer ${token}`;
          }
        }

        const res = await fetch(
          `http://localhost:5000/api${url}`, // ✅ FIXED BASE URL
          {
            method: "GET",
            headers,
            credentials: "include",
          }
        );

        const json = await res.json();

        if (!res.ok) {
          setError(json?.message || "Request failed");
          setData(null);
          return;
        }

        setData(json);
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    },
    [endpoint, isAuth, auth]
  );

  useEffect(() => {
    if (immediate && endpoint) {
      fetchData();
    }
  }, [immediate, endpoint, fetchData]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetch;