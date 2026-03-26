import React from 'react';
import ProductRow from './ProductRow';
import './ProductTable.css'
const ProductTable = ({products}) => {
    return (
        <div style={{display: 'flex', justifyContent: 'center', marginTop: '10px'}}>
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product, index) => <ProductRow key={index} index={index} product={product}></ProductRow>)
                    }
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;