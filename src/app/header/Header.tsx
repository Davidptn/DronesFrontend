import styles from "./header.module.css";
import { ICONS } from "../../shared";
import { Link, NavLink } from "react-router-dom";

export function Header() {
	return <header className={styles.header}></header>;
}
