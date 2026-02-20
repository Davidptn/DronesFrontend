import { Link } from 'react-router-dom'
import { ICONS, IMAGES } from '../../shared'
import styles from './catalog.module.css'
import { ProductList, SelectCategory } from '../../components'
import { Pagination } from "../../components/pagination";
import { useGetProducts } from '../../hooks'
import { useState, useMemo } from 'react';
import { Product } from "../../shared/types";


export function CatalogPage(){
    const [selectedCategory, setSelectedCategory] = useState<number | 'all'>('all')
    const [searchValue, setSearchValue] = useState<string>("")
    const [page, setPage] = useState(1);
    const {products, isLoading, error} = useGetProducts()

    const ITEMS_PER_PAGE = 16;
    
    const filteredProducts = useMemo(() => {
        if (!products) return [];

        let result = products.filter(product =>
            product.name.toLowerCase().includes(searchValue.toLowerCase())
        );

        if (selectedCategory !== 'all') {
            result = result.filter(product => 
                product.categoryId === selectedCategory
            );
        }

            return result;
        }, [products, searchValue, selectedCategory]);

        if (isLoading) return <div>Loading.....</div>;
        if (error) return <div>Error occured. {error}</div>;
    

    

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
                <SelectCategory selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
            </div>

            <div className={styles.productList}>
                {
					isLoading ? <p>Products are loading, please wait</p> : <></>
				}
				{
					error ? <p>Error when trying to get products. Please try again later</p> : <ProductList filteredProducts={filteredProducts} />
				}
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
