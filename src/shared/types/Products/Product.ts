import { Category } from "../Categories/Category";

export interface Product {
    id: number,
    discount: number | null;
    name: string;
    price: number;
    amount: number;
    categoryId: number;
    category: {
        id: number,
        title: string,
        image: string
    };
    imageUrl: string
}