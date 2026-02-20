import { useEffect, useState } from "react"
import { Product } from "../shared/types"
import { HREF } from '../shared'


interface UseGetProductsContract {
    isLoading: boolean
    products: Product[]
    error: string | null
}

export interface ProductErrorResponse {
	success: false;
	message: string;
}

export interface ProductGetAllSuccessResponse {
	success: true;
	data: {
		products: Product[];
	};
}
export type ProductGetAllResponse =
	| ProductErrorResponse
	| ProductGetAllSuccessResponse;
    
export function useGetProducts(): UseGetProductsContract {
    const [products, setProducts] = useState<Product[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    useEffect( () => {
        async function getProducts() {
            try {
                setIsLoading(true)
                const response = await fetch(`${HREF}/products`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    },
                })
                
                const data: ProductGetAllResponse = await response.json()
                
                if (data.success){
                    setProducts(data.data.products)
                }else{
                    setError(data.message)
                    setError(data.message)
                }
                setIsLoading(false)
                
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