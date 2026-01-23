import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './home.module.css';
import { ICONS } from "../../shared";

interface Product {
    id: number;
    name: string;
    price: number;
    image?: string;
    description?: string;
    category?: {
        name: string;
    };
}

// static api
const API_BASE_URL = 'http://localhost:3000/api';

const getUserFriendlyError = (status: number): string => {
    switch (status) {
        case 400: 
            return 'Невірний запит. Спробуйте оновити сторінку.';
        case 404: 
            return 'Товари не знайдено.';
        case 500: 
            return 'Помилка сервера. Ми вже працюємо над цим.';
        default: 
            return 'Щось пішло не так. Спробуйте пізніше.';
    }
};

const fetchProductSuggestions = async (type: 'new' | 'popular', limit: number = 4): Promise<Product[]> => {
    try {
        const queryParams = new URLSearchParams({
            [type]: 'true',
            limit: limit.toString(),
        });

        const response = await fetch(`${API_BASE_URL}/products/suggestions?${queryParams}`);
        const data = await response.json();

        if (!response.ok) {
            const errorMessage = data.message || getUserFriendlyError(response.status);
            throw new Error(errorMessage);
        }

        return data.data.products; 
    } catch (error) {
        if (error instanceof Error && error.message === 'Failed to fetch') {
            throw new Error('Відсутнє з’єднання з сервером. Перевірте інтернет.');
        }
        throw error;
    }
};

export function HomePage() {
    const [newArrivals, setNewArrivals] = useState<Product[]>([]);
    const [popularItems, setPopularItems] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            setError(null);
            
            try {
                const [newData, popularData] = await Promise.all([
                    fetchProductSuggestions('new', 3),
                    fetchProductSuggestions('popular', 4)
                ]);

                setNewArrivals(newData);
                setPopularItems(popularData);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('Невідома помилка');
                }
            } finally {
                setIsLoading(false);
            }
        };

        loadData();
    }, []);

    if (error) {
        return (
            <div className={styles.container}>
                <div style={{ textAlign: 'center', padding: '50px' }}>
                    <h2 style={{ color: '#d32f2f' }}>Ой, халепа! 😕</h2>
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()} className={styles.darkButton}>
                        Спробувати знову
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.heroImageSpan}>
                <img src={ICONS.mainDrone} alt="Main Drone" className={styles.heroImage} />
            </div>
            <section className={styles.hero}>
                <div className={styles.heroEllipse}></div>
                <h1 className={styles.mainTitle}>
                    ТЕХНОЛОГІЇ<br />ЯКІ ЗМІНЮЮТЬ РЕАЛЬНІСТЬ
                </h1>
                <div className={styles.heroContent}>
                    <div className={styles.heroBadge}>
                        <p>Передові технології в одному місці.<br /> Обирай найкраще для найважливішого.</p>
                        <button className={styles.darkButton}>ДО КАТАЛОГУ</button>
                    </div>    
                </div>
            </section>

            <section className={styles.content}>
                <section className={styles.about}>
                    <h2 className={styles.sectionTitle}>ПРО НАС</h2>
                    <p className={styles.aboutText}>
                        Ми — команда, що об’єднує технології та надійність. 
                        Пропонуємо дрони й тепловізори, перевірені у найскладніших умовах. 
                        Обираємо тільки те, чому довіряємо самі.
                    </p>
                    <button className={styles.outlineButton}>ЧИТАТИ БІЛЬШЕ <span>→</span></button>
                </section>

                <section className={styles.newArrivals}>
                    <h2 className={styles.sectionTitle}>НОВЕ НА САЙТІ</h2>
                    
                    {isLoading ? (
                         <div style={{ textAlign: 'center', padding: '20px' }}>Завантаження...</div>
                    ) : (
                        <div className={styles.newGrid}>
                            {newArrivals.map((product, index) => {
                                const cardColors = [styles.cardYellow, styles.cardGreen, styles.cardBlue];
                                const colorClass = cardColors[index % cardColors.length];

                                return (
                                    <div key={product.id} className={`${styles.newCard} ${colorClass}`}>
                                        <img src={product.image || ICONS.miniDrone} alt={product.name} />
                                        <h3>{product.name}</h3>
                                        <p>{product.description || product.category?.name}</p>
                                        <div className={styles.cardFooter}>
                                            <span>from ${product.price}</span>
                                            <Link to={`/products/${product.id}`}>
                                                <button className={styles.buyButton}>КУПИТИ →</button>
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                <section className={styles.catalog}>
                    <h2 className={styles.sectionTitle}>КАТАЛОГ</h2>
                    
                    {isLoading ? (
                        <div style={{ textAlign: 'center', padding: '20px' }}>Завантаження...</div>
                    ) : (
                        <div className={styles.catalogGrid}>
                            {popularItems.map((product) => (
                                <Link to={`/products/${product.id}`} key={product.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <div className={styles.catalogItem}>
                                        <img src={product.image || ICONS.miniDrone} alt={product.name} />
                                        <h4>{product.name}</h4>
                                        <p className={styles.price}>{product.price} ₴</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                    
                    <button className={`${styles.darkButton} ${styles.darkButtonWide}`}>
                      ДИВИТИСЬ ВСІ <span>→</span>
                    </button>
                </section>
            </section>
        </div>
    );
}