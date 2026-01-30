import { Link } from 'react-router-dom'
import { ICONS, IMAGES } from '../../shared'
import styles from './home.module.css'

export function HomePage() {
	return (
	<main>
		<div className={styles.heading}>
			<p className={styles.headingText}>ТЕХНОЛОГІЇ</p>
			<p className={styles.headingText}>ЯКІ ЗМІНЮЮТЬ РЕАЛЬНІСТЬ</p>
		</div>
		<ICONS.BigDrone className={styles.BigDrone} />
		<div className={styles.toCatalog}>
			<span>Передові технології в одному місці.<br/> Обирай найкраще для найважливішого.</span>
			<Link to='/catalog'>ДО КАТАЛОГУ</Link>
		</div>
		<div className={styles.whiteEllipse}/>
		<div className={styles.whiteSpace}/>
		<div className={styles.aboutUsBlock}>
			<h3>ПРО НАС</h3>
			<span>Ми — команда, що об'єднує технології та надійність.<br/> Пропонуємо дрони й тепловізори, перевірені у найскладніших умовах.<br/> Обираємо тільки те, чому довіряємо самі.</span>
			<Link to='/about'>
				<p>ЧИТАТИ БІЛЬШЕ</p>
				<ICONS.RightArrow/>
			</Link>
		</div>
		<h3 className={styles.newOnSite} >НОВЕ НА САЙТІ</h3>

		<img className={styles.firstNewCardImage} src={IMAGES.firstNewDrone} alt="first image of new" />
		<div className={styles.firstNewCard}>
			<div className={styles.gradientOfFirstNewCard}>
				<div className={styles.firstNewCardContent}>
					<div className={styles.firstNewCardTextBlock}>
						<p className={styles.firstNewCardTextTitle}>
							DJI Mini 4K
						</p>
						<span className={styles.firstNewCardTextDesc} >
							Easy-To-Use Mini Camera Drone
						</span>
					</div>
					<div className={styles.firstNewCardToBuyBlock}>
						<p className={styles.firstNewCardToBuyPrice}>
							from to $299
						</p>
						<Link to='/products/1'>
							<p>КУПИТИ</p>
							<ICONS.WhiteRightArrow></ICONS.WhiteRightArrow>
						</Link>
					</div>
				</div>
			</div>
		</div>
		
		<img className={styles.secondNewCardImage} src={IMAGES.secondNewDrone} alt="second image of new" />
		<div className={styles.secondNewCard}>
			<div className={styles.gradientOfSecondNewCard}>
				<div className={styles.secondNewCardContent}>
					<div className={styles.secondNewCardTextBlock}>
						<p className={styles.secondNewCardTextTitle}>
							DJI Mini 4K
						</p>
						<span className={styles.secondNewCardTextDesc} >
							Easy-To-Use Mini Camera Drone
						</span>
					</div>
					<div className={styles.secondNewCardToBuyBlock}>
						<p className={styles.secondNewCardToBuyPrice}>
							from to $299
						</p>
						<Link to='/products/2'>
							<p>КУПИТИ</p>
							<ICONS.WhiteRightArrow></ICONS.WhiteRightArrow>
						</Link>
					</div>
				</div>
			</div>
		</div>
		
		<img className={styles.thirdNewCardImage} src={IMAGES.thirdNewDrone} alt="third image of new" />
		<div className={styles.thirdNewCard}>
			<div className={styles.gradientOfThirdNewCard}>
				<div className={styles.thirdNewCardContent}>
					<div className={styles.thirdNewCardTextBlock}>
						<p className={styles.thirdNewCardTextTitle}>
							DJI Mini 4Pro
						</p>
						<span className={styles.thirdNewCardTextDesc} >
							Easy-To-Use Mini Camera Drone
						</span>
					</div>
					<div className={styles.thirdNewCardToBuyBlock}>
						<p className={styles.thirdNewCardToBuyPrice}>
							from to $299
						</p>
						<Link to='/products/3'>
							<p>КУПИТИ</p>
							<ICONS.WhiteRightArrow></ICONS.WhiteRightArrow>
						</Link>
					</div>
				</div>
			</div>
		</div>
		<div className={styles.CatalogBlock}>
			<h3>
				КАТАЛОГ
			</h3>
			<div className={styles.catalogProducts}>
				<Link to='/products/1' className={styles.catalogProduct}>
					<img src="https://www-cdn.djiits.com/cms/uploads/ae5d8b9987be8d5ecdeb5d502a1e887c.png"/>
					<div className={styles.catalogProductText}>
						<p>DJI Mini 4K</p>
						<div className={styles.catalogProductPricing}>
							<p>29 900$</p>
						</div>
					</div>
				</Link>
				<Link to='/products/1' className={styles.catalogProduct}>
					<img src="https://www-cdn.djiits.com/cms/uploads/ae5d8b9987be8d5ecdeb5d502a1e887c.png"/>
					<div className={styles.catalogProductText}>
						<p>DJI Mini 4K</p>
						<div className={styles.catalogProductPricing}>
							<p>29 900$</p>
						</div>
					</div>
				</Link>
				<Link to='/products/1' className={styles.catalogProduct}>
					<img src="https://www-cdn.djiits.com/cms/uploads/ae5d8b9987be8d5ecdeb5d502a1e887c.png"/>
					<div className={styles.catalogProductText}>
						<p>DJI Mini 4K</p>
						<div className={styles.catalogProductPricing}>
							<p>29 900$</p>
						</div>
					</div>
				</Link>
				<Link to='/products/1' className={styles.catalogProduct}>
					<img src="https://www-cdn.djiits.com/cms/uploads/ae5d8b9987be8d5ecdeb5d502a1e887c.png"/>
					<div className={styles.catalogProductText}>
						<p>DJI Mini 4K</p>
						<div className={styles.catalogProductPricing}>
							<p>29 900$</p>
						</div>
					</div>
				</Link>
			</div>
			<Link className={styles.toCatalogButton} to='/catalog' >
				<p>ДИВИТИСЬ ВСІ</p>
				<ICONS.WhiteRightArrow/>
			</Link>
			
		</div>
	</main>
	)
}
