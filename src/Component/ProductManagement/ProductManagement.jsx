import React, { use, useState } from 'react';
import ProductForm from '../ProductForm/ProductForm';
import ProductTable from '../ProductTable/ProductTable';
import { DataContext } from '../../App';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const handleAddProduct = (product) => {
        const newArry = [...products, product];
        setProducts(newArry);
    }
    const {gift, gift2} = use(DataContext)
    return (
        <div>
            <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
            <ProductTable products={products}></ProductTable>
        </div>
    );
};

export default ProductManagement;