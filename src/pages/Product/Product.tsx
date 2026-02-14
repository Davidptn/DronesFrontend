import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styles from './product.module.css';
import { HREF } from '../../shared/api/config';
import { isBlock } from 'typescript';
import { ICONS } from "../../shared";

interface IDetail {
  id: number;
  characteristic: string;
  description: string;
  blockId: number;
}

interface IBlock {
  id: number;
  header: string;
  description: string;
  image: string | null;
  productId: number;
  techDetails: IDetail[];
}

interface IProduct {
  id: number;
  name: string;
  price: number;
  discount: number | null;
  amount: number;
  categoryId: number;
  category: {
    id: number;
    title: string;
    image: string;
  };
  blocks: IBlock[];
}

export function ProductPage() {
    const { id } = useParams<{ id: string }>();
    const [product,setProduct] = useState<IProduct | null>(null);
    const [similar, setSimilar] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                const prodRes = await fetch(`${HREF}/products/${id}`);
                const prodJson = await prodRes.json();
                
                if (prodJson.success) {
                    setProduct(prodJson.data);
                }
                
                const simRes = await fetch(`${HREF}/products`);
                const simJson = await simRes.json();
                
                if (simJson.success) {
                    const filteredSimilar = simJson.data
                        .filter((p: IProduct) => p.id !== Number(id))
                        .slice(0, 4);
                    setSimilar(filteredSimilar);
                }
            } catch (e) {
                console.error("Error fetching data:", e);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return <div className={styles.loader}>Завантаження...</div>;
    if (!product) return <div className={styles.error}>Товар не знайдено</div>;

    const mainImage = product.blocks?.[0]?.image || "";

    return (
        <div className={styles.container}>
            <div className={styles.productCard}>
                <div className={styles.priceInfo}>
                    {mainImage && <img src={mainImage} alt={product.name} className={styles.priceCardImage} />}
                    <div className={styles.priceValue}>
                        <p className={styles.priceCardTitle}>{product.name}</p>
                        <div className={styles.countedPrice}>
                            <p className={product.discount ? styles.discountedPrice : styles.price}>
                                {product.price.toLocaleString()} ₴
                            </p>
                            {product.discount && (
                                <p className={styles.discount}>{product.price - product.discount} ₴</p>
                            )}
                        </div>
                    </div>
                </div>
                <div className={styles.actions}>
                    <ICONS.Cart />
                    <button className={styles.buyButton}>Замовити</button>
                </div>
            </div>

            <section className={styles.hero}>
                <h1 className={styles.title}>{product.name}</h1>
                <p className={styles.subtitle}>
                   Технології, що змінюють реальність. Обирай найкраще для найважливішого.
                </p>
                <div className={styles.droneDisplay}>
                    {mainImage && <img src={mainImage} alt={product.name} className={styles.mainImage} />}
                </div>
                <div className={styles.heroEllipse}></div>
            </section>

            <div className={styles.videoBlock}>
                <div>
                    <h1>ВОЛОДИТЕ КОЖНИМ КУТОМ</h1>
                    <p>
                        Представляємо висококласну систему з трьома камерами, де кожна об'єктив має свій перископ, створечний знімальний зображення - від ширококутних пейзажів до детальних телефото-знімків крупним планом. Усі три камери оснащені функцією Dual Native ISO Fusion, яка бездоганно поєднує перехідні високі і низькі значення ISO для захоплення приголомшливих деталей, навіть при номінальному освітленні. Деталей, яких ніколи не було видно досі, і динамічного традіційного рівнів.
                    </p>
                    <p>
                        Крім того, ви можете розкрити свій творчий потенціал завдяки можливостям зйомки в форматі RAW з високою роздільною здатністю (до 5 кадрів), а також таким функціям, як «Вільний панорамний» та «Фокусування на об'єкті», які доступні на всіх камерах.
                    </p>
                </div>
                <div className={styles.videoWrapper}>
                    <iframe 
                        src="https://www.youtube.com/embed/_yO0fliT0Q4" 
                        title="Introducing DJI Mavic 3 Pro" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
            </div>

            <div className={styles.contentBody}>
                {product.blocks?.map((block) => {
                    const isTechBlock = block.techDetails && block.techDetails.length > 0;

                    if (isTechBlock) {
                        return (
                            <section key={block.id} className={styles.techBlock}>
                                <h2 className={styles.blockTitle}>{block.header}</h2>
                                <p className={styles.blockDesc}>{block.description}</p>
                                <div className={styles.techGrid}>
                                    {block.techDetails.map((detail) => (
                                        <div key={detail.id} className={styles.techItem}>
                                            <h3 className={styles.techChar}>{detail.characteristic}</h3>
                                            <span className={styles.techDesc}>{detail.description}</span>
                                        </div>
                                    ))}
                                </div>
                                {block.image && (
                                    <div className={styles.techImageWrapper}>
                                        <img src={block.image} alt={block.header} className={styles.blockImage} />
                                    </div>
                                )}
                            </section>
                        );
                    }

                    return (
                        <section key={block.id} className={styles.featureBlock}>
                            <div className={styles.featureText}>
                                <h2>{block.header}</h2>
                                <div dangerouslySetInnerHTML={{ __html: block.description }} />
                            </div>
                            {block.image && (
                                <div className={styles.featureMedia}>
                                    <img src={block.image} alt={block.header} />
                                </div>
                            )}
                        </section>
                    );
                })}
            </div>

            <section className={styles.similarSection}>
                {/* <h2 className={styles.similarTitle}>СХОЖІ ТОВАРИ</h2>
                <div className={styles.similarGrid}>
                    {similar.map(item => (
                        <div key={item.id} className={styles.itemCard}>
                            <img 
                                src={item.blocks?.[0]?.image || ""} 
                                alt={item.name} 
                                className={styles.cardImage} 
                            />
                            <div className={styles.cardInfo}>
                                <h4>{item.name}</h4>
                                <div className={styles.cardFooter}>
                                    <span>{item.price.toLocaleString()} ₴</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button className={styles.viewAllBtn}>ДИВИТИСЬ ВСІ</button> */}
            </section>
        </div>
    );
}