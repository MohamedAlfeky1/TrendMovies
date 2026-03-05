import i18n from "@/i18n";
import axiosInstance from "@/services/axiosConfig";
import { useEffect, useState } from "react";

export function useFetch(url, params = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(url, {
          params: {
            page: 1,
            ...params,
          },
          signal: controller.signal,
        });
        setData(res.data.results);
        setError(null);
      } catch (err) {
        if (err.name !== "CanceledError") {
          setError(err.message || "Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [url, i18n.language]);

  return { data, loading, error };
}
