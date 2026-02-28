import { Link } from "react-router-dom";
import { ICONS, IMAGES } from "../../shared";
import styles from "./home.module.css";
import { ProductList } from "../../components";
import { useGetProducts } from "../../hooks";
import { useEffect } from "react";
import { useGetProductSuggestions } from "../../hooks/use-get-similar";

export function HomePage() {
	const { products, isLoading, error } = useGetProducts();
	// const { newProducts, newIsLoading, newError } = useGetProductSuggestions();
	console.log(products);
	console.log(products)

	if (!products || products.length === 0) return null;

	const [first_new, second_new, last_new] = products.slice(0, 3);
	console.log(first_new.image)
	return (
		<>
			<div className={styles.heading}>
				<p className={styles.headingText}>ТЕХНОЛОГІЇ</p>
				<p className={styles.headingText}>ЯКІ ЗМІНЮЮТЬ РЕАЛЬНІСТЬ</p>
			</div>
			<ICONS.BigDrone className={styles.BigDrone} />
			<div className={styles.toCatalog}>
				<span>
					Передові технології в одному місці.
					<br /> Обирай найкраще для найважливішого.
				</span>
				<Link to="/catalog">ДО КАТАЛОГУ</Link>
			</div>
			<div className={styles.whiteEllipse} />
			<div className={styles.whiteSpace} />
			<div className={styles.aboutUsBlock}>
				<h3>ПРО НАС</h3>
				<span>
					Ми — команда, що об'єднує технології та надійність.
					<br /> Пропонуємо дрони й тепловізори, перевірені у
					найскладніших умовах.
					<br /> Обираємо тільки те, чому довіряємо самі.
				</span>
				<Link to="/about">
					<p>ЧИТАТИ БІЛЬШЕ</p>
					<ICONS.RightArrow />
				</Link>
			</div>
			<h3 className={styles.newOnSite}>НОВЕ НА САЙТІ</h3>

			<img
				className={styles.firstNewCardImage}
				src={first_new.image}
				alt="first image of new"
			/>
			<div className={styles.firstNewCard}>
				<div className={styles.gradientOfFirstNewCard}>
					<div className={styles.firstNewCardContent}>
						<div className={styles.firstNewCardTextBlock}>
							<p className={styles.firstNewCardTextTitle}>
								{first_new.name}
							</p>
							<span className={styles.firstNewCardTextDesc}>
							</span>
						</div>
						<div className={styles.firstNewCardToBuyBlock}>
							<p className={styles.firstNewCardToBuyPrice}>
								from to ${first_new.price}
							</p>
							<Link to={`/products/${first_new.id}`}>
								<p>КУПИТИ</p>
								<ICONS.WhiteRightArrow></ICONS.WhiteRightArrow>
							</Link>
						</div>
					</div>
				</div>
			</div>

			<img
				className={styles.secondNewCardImage}
				src={second_new.image}
				alt="second image of new"
			/>
			<div className={styles.secondNewCard}>
				<div className={styles.gradientOfSecondNewCard}>
					<div className={styles.secondNewCardContent}>
						<div className={styles.secondNewCardTextBlock}>
							<p className={styles.secondNewCardTextTitle}>
								{second_new.name}
							</p>
							<span className={styles.secondNewCardTextDesc}>
							</span>
						</div>
						<div className={styles.secondNewCardToBuyBlock}>
							<p className={styles.secondNewCardToBuyPrice}>
								from to ${second_new.price}
							</p>
							<Link to={`/products/${second_new.id}`}>
								<p>КУПИТИ</p>
								<ICONS.WhiteRightArrow></ICONS.WhiteRightArrow>
							</Link>
						</div>
					</div>
				</div>
			</div>

			<img
				className={styles.thirdNewCardImage}
				src={last_new.image}
				alt="third image of new"
			/>
			<div className={styles.thirdNewCard}>
				<div className={styles.gradientOfThirdNewCard}>
					<div className={styles.thirdNewCardContent}>
						<div className={styles.thirdNewCardTextBlock}>
							<p className={styles.thirdNewCardTextTitle}>
								{last_new.name}
							</p>
							<span className={styles.thirdNewCardTextDesc}>
							</span>
						</div>
						<div className={styles.thirdNewCardToBuyBlock}>
							<p className={styles.thirdNewCardToBuyPrice}>
								from to ${last_new.price}
							</p>
							<Link to={`/products/${last_new.id}`}>
								<p>КУПИТИ</p>
								<ICONS.WhiteRightArrow></ICONS.WhiteRightArrow>
							</Link>
						</div>
					</div>
				</div>
			</div>
			<div className={styles.CatalogBlock}>
				<h3>КАТАЛОГ</h3>
				<div className={styles.catalogProducts}>
					{isLoading ? (
						<p>Products are loading, please wait</p>
					) : (
						<></>
					)}
					{error ? (
						<p>
							Error when trying to get products. Please try again
							later
						</p>
					) : (
						<ProductList filteredProducts={products} />
					)}
				</div>
				<Link className={styles.toCatalogButton} to="/catalog">
					<p>ДИВИТИСЬ ВСІ</p>
					<ICONS.WhiteRightArrow />
				</Link>
			</div>
		</>
	);
}
