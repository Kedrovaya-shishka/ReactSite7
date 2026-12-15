
import { NavLink } from 'react-router-dom'
import styles from './header.module.scss'
import { Hero } from '../Photo.js'

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>

                <NavLink to="/" className={styles.logo}>
                    <img src={Hero.Groueef} alt="Exotic Indian Eats" />
                </NavLink>

                <nav className={styles.navigation}>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? styles.active : ''
                        }
                    >
                        Home
                    </NavLink>

                    <a href="/#menu">Our Menu</a>
                    <a href="/#gallery">Gallery</a>
                    <a href="/#about">About Us</a>
                    <a href="/#more">More</a>
                </nav>

            </div>
        </header>
    )
}
