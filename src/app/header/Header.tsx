import styles from "./header.module.css";
import { ICONS } from "../../shared";
import { Link } from "react-router-dom";


interface HeaderProps {
    onCartOpen: (e: React.MouseEvent) => void;
}

export function Header({ onCartOpen }: HeaderProps) {
    return (
        <header className={styles.header}>
			<div className={styles.headerLinks}>
				{
					<Link to="/catalog" className={styles.headerLink}>
						КАТАЛОГ
					</Link>
				}
				{
					<Link to="/about" className={styles.headerLink}>
						ПРО НАС
					</Link>
				}
				{
					<Link to="/contacts" className={styles.headerLink}>
						КОНТАКТИ
					</Link>
				}
			</div>
            <Link to="/">
                <ICONS.HeaderLogo className={styles.headerLogo} />
            </Link>

            <div className={styles.headerProfile}>
                <div 
					className={styles.headerProfileCart} 
					onClick={(e) => onCartOpen(e)}
					style={{ cursor: 'pointer' }}
				>
					<ICONS.Cart className={styles.headerProfileCartIcon} />
					<ICONS.CartOnHover className={styles.headerProfileCartIconHover} />
				</div>

                <Link className={styles.headerProfileProfile} to="/profile">
                    <ICONS.Profile className={styles.headerProfileProfileIcon} />
                    <ICONS.ProfileOnHover className={styles.headerProfileProfileIconHover} />
                </Link>
            </div>
        </header>
    );
}
