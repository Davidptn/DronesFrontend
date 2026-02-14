import { Link } from "react-router-dom";
import styles from './product-card.module.css'
import { ProductCardProps } from "./product-card.types";

export function ProductCard (props: ProductCardProps){
    const {name, price, imageUrl, id} = props
    let href = `/products/${id}`
    return (
        <Link to={href} className={styles.catalogProduct}>
            <img src={imageUrl}/>
            <div className={styles.catalogProductText}>
                <p>{name}</p>
                <div className={styles.catalogProductPricing}>
                    <p>{price} ₴</p>
                </div>
            </div>
        </Link>
    )
}