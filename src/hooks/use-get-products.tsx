import { useEffect, useState } from "react"
import { Product } from "../shared/types"
import { HREF } from "../shared/api"


export interface ProductGetAllSuccessResponse {
	success: true;
	data: {
		products: Product[];
	};
}

interface UseGetProductsContract {
    isLoading: boolean
    products: ProductGetAllSuccessResponse
    error: string | null
}

export function useGetProducts(limit?:string, take?:string): UseGetProductsContract {

    const [products, setProducts] = useState<ProductGetAllSuccessResponse>({})
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)
    let parsedLimit: number = limit ? parseInt(limit, 10) : 4;
    let parsedTake: number = take ? parseInt(take, 10) : 10;

    console.log(parsedLimit, parsedTake)
    useEffect( () => {
        async function getProducts() {
            try {
                setIsLoading(true)

                const response = await fetch(`${HREF}/products?limit=${parsedLimit}&take=${parsedTake}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    },
                })
                const data: ProductGetAllSuccessResponse[] = await response.json()

                setProducts(data)
            } catch (error) {
                console.error(error)
                if (error instanceof Error) {
                    setError(error.message)
                }
            } finally {
                setIsLoading(false)
            }
        }
        getProducts()
    }, [])
        
    return {
        products,
        isLoading,
        error
    }
}