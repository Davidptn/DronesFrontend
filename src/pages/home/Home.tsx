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

			</div>
		</div>
		
		<img className={styles.secondNewCardImage} src={IMAGES.secondNewDrone} alt="second image of new" />
		<div className={styles.secondNewCard}>
			
		</div>
		
		<img className={styles.thirdNewCardImage} src={IMAGES.thirdNewDrone} alt="third image of new" />
		<div className={styles.thirdNewCard}>
			
		</div>
	</main>
	)
}
