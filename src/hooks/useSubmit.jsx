import { useState, useCallback } from "react";
import { useAuth } from "./useAuth";

const BASE_URL = "http://localhost:5000/api"; // ✅ FIXED (no /auth here)

const useSubmit = ({ isAuth = false } = {}) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const { getToken } = useAuth();

  const submit = useCallback(
    async (endpoint, body, options = {}) => {
      const { method = "POST" } = options;

      const isFormData = body instanceof FormData;

      setLoading(true);
      setData(null);

      try {
        const headers = {
          Accept: "application/json",
        };

        if (!isFormData) {
          headers["Content-Type"] = "application/json";
        }

        // ✅ Attach token only if required
        if (isAuth) {
          const token = getToken();

          if (token) {
            headers["Authorization"] = `Bearer ${token}`;
          }
        }

        const fetchOptions = {
          method,
          credentials: "include",
          headers,
        };

        if (method !== "GET" && method !== "HEAD") {
          fetchOptions.body = isFormData
            ? body
            : JSON.stringify(body);
        }

        // ✅ FIXED URL (NO DOUBLE /auth ISSUE)
        const res = await fetch(`${BASE_URL}${endpoint}`, fetchOptions);

        const json = await res.json();

        if (!res.ok) {
          let errorMsg = json.message || "Something went wrong";

          if (json.errors && typeof json.errors === "object") {
            const firstKey = Object.keys(json.errors)[0];
            if (Array.isArray(json.errors[firstKey])) {
              errorMsg = json.errors[firstKey][0];
            }
          }

          return {
            ok: false,
            error: errorMsg,
            data: json,
          };
        }

        setData(json);

        return {
          ok: true,
          data: json,
        };
      } catch (err) {
        return {
          ok: false,
          error: err.message || "Network error",
          data: null,
        };
      } finally {
        setLoading(false);
      }
    },
    [isAuth, getToken]
  );

  return { submit, loading, data };
};

export default useSubmit;