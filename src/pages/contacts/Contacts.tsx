import { ICONS } from '../../shared'
import styles from './contacts.module.css'

export function ContactsPage() {
	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Контакти</h1>

			<div className={styles.contentBlock}>

				<div className={styles.infoColumn}>
					<h2 className={styles.infoTitle}>Наші контакти</h2>

					<div className={styles.contactItem}>
						<ICONS.phone />
						<span>+38 (067) 123-45-67</span>
					</div>

					<div className={styles.contactItem}>
						<ICONS.email />
						<span>info@dronex.com.ua</span>
					</div>

					<div className={styles.contactItem}>
						<ICONS.location />
						<span>вул. Університетська, 22, м. Дніпро, 49000, Україна</span>
					</div>

					<div className={styles.contactItem}>
						<ICONS.calendar />
						<span>Пн–Пт: 10:00 – 18:00, Сб–Нд: вихідні</span>
					</div>

					<p className={styles.socialTitle}>Ми в соцмережах:</p>
					<div className={styles.socialIcons}>
						<a href="#" aria-label="Facebook">
							<ICONS.facebook />
						</a>
						<a href="#" aria-label="Telegram">
							<ICONS.telegram />
						</a>
						<a href="#" aria-label="Instagram">
							<ICONS.instagram />
						</a>
					</div>
				</div>

				<div className={styles.formColumn}>
					<h2 className={styles.formTitle}>Зв'язатися з нами</h2>

					<div className={styles.formGroup}>
						<label className={styles.formLabel}>Ім'я</label>
						<input
							className={styles.formInput}
							type="text"
							placeholder="Ваше Ім'я"
						/>
					</div>

					<div className={styles.formGroup}>
						<label className={styles.formLabel}>Телефон</label>
						<input
							className={styles.formInput}
							type="tel"
							placeholder="+ 38 0"
						/>
					</div>

					<div className={styles.formGroup}>
						<label className={styles.formLabel}>E-mail</label>
						<input
							className={styles.formInput}
							type="email"
							placeholder="Ваше E-mail"
						/>
					</div>

					<div className={styles.formGroup}>
						<label className={styles.formLabel}>Повідомлення</label>
						<textarea
							className={styles.formTextarea}
							placeholder="Ваше повідомлення"
						/>
					</div>

					<button className={styles.submitBtn}>Надіслати</button>
				</div>
			</div>
		</div>
	)
}

