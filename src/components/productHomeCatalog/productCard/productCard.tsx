import { Link } from "react-router-dom";
import styles from "./product-card.module.css";
import { ProductCardProps } from "./product-card.types";

export function ProductCard (props: ProductCardProps){
    const {name, price, image, id, discount} = props
    let href = `/products/${id}`

    const hasDiscount = discount && discount > 0;
    const discountedPrice = hasDiscount 
        ? Math.round(price - (price * discount / 100)) 
        : price;

    return (
        <Link to={href} className={styles.catalogProduct}>
            <img src={image}/>
            <div className={styles.catalogProductText}>
                <p>{name}</p>
                <div className={styles.catalogProductPricing}>
                    {hasDiscount ? (
                        <>
                            <p className={styles.oldPrice}>{price} ₴</p>
                            <p className={styles.currentPrice}>{discountedPrice} ₴</p>
                        </>
                    ) : (
                        <p className={styles.normalPrice}>{price} ₴</p>
                    )}
                </div>


            </div>
        </Link>
    )
}
