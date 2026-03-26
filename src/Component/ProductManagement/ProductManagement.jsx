import React, { useState } from 'react';
import ProductForm from '../ProductForm/ProductForm';
import ProductTable from '../ProductTable/ProductTable';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const handleAddProduct = (product) => {
        const newArry = [...products, product];
        setProducts(newArry);
    }
    return (
        <div>
            <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
            <ProductTable products={products}></ProductTable>
        </div>
    );
};

export default ProductManagement;