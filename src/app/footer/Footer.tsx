import { Link } from "react-router-dom";
import { ICONS } from "../../shared";
import styles from "./footer.module.css";

export function Footer() {
	return (
		<footer>
			<div className={styles.whiteEllipse}/>
			<div className={styles.insideFooter} >
				<div className={styles.cifry}>
					<div>
						<p className={styles.zh}>1K+</p>
						<p  className={styles.prst}>Успішних відправок</p>
					</div>
					<div>
						<p className={styles.zh}>1.5K+</p>
						<p  className={styles.prst}>Задоволених клієнтів</p>
					</div>
					<div>
						<p className={styles.zh}>24/7</p>
						<p  className={styles.prst}>Підтримка клієнтів</p>
					</div>
				</div>
				<ICONS.BigDronesFooter className={styles.bigDroness} />
			</div>
		</footer>
	);
}
