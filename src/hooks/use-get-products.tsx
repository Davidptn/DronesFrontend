import { useEffect, useState } from "react";
import { Product } from "../shared/types";
import { HREF } from "../shared/api";

export interface ProductGetAllSuccessResponse {
    success: true;
    data: {
        products: Product[];
    };
}

interface UseGetProductsContract {
    isLoading: boolean;
    products: Product[] | null; // Упростил для удобства использования в компоненте
    error: string | null;
}

export function useGetProducts(limit: string = "20", take: string = "20"): UseGetProductsContract {
    const [products, setProducts] = useState<Product[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function getProducts() {
            try {
                setIsLoading(true);
                setError(null);

                // Используем переданные лимиты, а не хардкод
                const response = await fetch(`${HREF}/products?limit=${limit}&take=${take}`, {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                });

                if (!response.ok) throw new Error("Ошибка при загрузке данных");

                const result: ProductGetAllSuccessResponse = await response.json();
                setProducts(result.data.products); // Сохраняем сразу массив продуктов
            } catch (err) {
                console.error(err);
                if (err instanceof Error) setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }
        getProducts();
    }, [limit, take]); // Теперь хук реагирует на изменение лимитов

    return { products, isLoading, error };
}