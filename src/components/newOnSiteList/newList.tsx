import { Link } from "react-router-dom";
import { ICONS, IMAGES } from "../../shared";
import styles from "./new-list.module.css";
import { Product } from "../../shared/types";
import { NewCard } from "../newOnSiteCard";
import { useGetProductSuggestions } from "../../hooks/use-get-suggestions";

export function newList() {
	const { suggestions, error } = useGetProductSuggestions({
		popular: true,
		limit: 3,
	});
	return (
		<div className={styles.newList}>
			{error && (
				<p className={styles.error}>
					Помилка при спробі оновити нові продукти
				</p>
			)}
			{!error &&
				suggestions.map((product) => (
					<NewCard
						key={product.id}
						id={product.id}
						title={product.name}
						imagee={product.image}
						price={product.price}
					/>
				))}
		</div>
	);
}
