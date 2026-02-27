import { useState, useEffect } from 'react';
import { HREF } from '../shared/api/config';
import { Product } from '../shared/types';

export function useGetProductSuggestions(productId: string | undefined, limit: number = 4) {
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) {
        setSuggestions([]);
        setError(null);
        return;
    }

    const fetchSuggestions = async () => {
        setError(null);

        try {
            const response = await fetch(
                `${process.env.HREF}/products/suggestions?sameAs=${productId}&limit=${limit}`
            );

            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.status}`);
            }

            const json = await response.json();

            if (json.success) {
                setSuggestions(json.data);
            } else {
                setSuggestions([]);
                setError(json.message || "Не удалось загрузить рекомендации");
            }
        } catch (err) {
            console.error("Suggestions fetch error:", err);
            setError(err instanceof Error ? err.message : "Ошибка при загрузке продуктов");
            setSuggestions([]); 
        }
    };

    fetchSuggestions();
  }, [productId, limit]);

  return { suggestions, error };
}