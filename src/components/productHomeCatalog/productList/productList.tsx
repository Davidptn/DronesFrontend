import styles from './product-list.module.css';
import { ProductCard } from "../productCard";
import { ProductListProps } from "./product-list.types";

export function ProductList({ filteredProducts }: ProductListProps) {
    console.log("ПРИШЛО С БЭКА:", filteredProducts);
    return (
        <div className={styles.container}>
        {filteredProducts.map(product => (
            <ProductCard 
            key={product.id} 
            id={product.id} 
            name={product.name} 
            price={product.price} 
            imageUrl={product.imageUrl} 
            />
        ))}
        </div>
    );
}