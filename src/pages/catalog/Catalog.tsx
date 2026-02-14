import { Link } from 'react-router-dom'
import { ICONS, IMAGES } from '../../shared'
import styles from './catalog.module.css'
import { ProductList } from '../../components'
import { Pagination } from "../../components/pagination";
import { useGetProducts } from '../../hooks'
import { useState } from 'react';


export function CatalogPage(){
    const [page, setPage] = useState(1);
    const {products, isLoading, error} = useGetProducts()
    
    console.log(products)

    if (isLoading) {
        return <div>Loading.....</div>
    }
    if (error) {
        return <div>Error occured. {error}</div>
    }

    return(
        <div className={styles.catalogPage}>
            <div className={styles.catalogPageHeading}>
                <p className = {styles.catalogHeading}>КАТАЛОГ</p>
            </div>

            <div className = {styles.catalogCategories}>
                <button className = {styles.allProducts}>
                    Всі
                </button>
                <button className = {styles.dronesProducts}>
                    <ICONS.DroneProductIcon className={styles.droneProductIcon}/>
                </button>
                <button className = {styles.thermalProducts}>
                    <ICONS.ThermalProductIcon className={styles.thermalProductIcon}/>
                </button>
            </div>

            <div className = {styles.productList}>
            {products && products.length === 0 ? (
                    <p>Товарів не знайдено</p>
                ) : (
                    <ProductList filteredProducts={products || []} />
                )}
            </div>

            <div className = {styles.pagination}>
                <Pagination 
                    currentPage={page}
                    totalPages={7}
                    onPageChange={(newPage) => setPage(newPage)}
                />
            </div>
        </div>
    )
}
