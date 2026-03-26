import React from 'react';

const ProductRow = ({product,index}) => {
    return (
        <tr>
            <td>{index+1}</td>
            <td>{product.productName}</td>
            <td>{product.productPrice}</td>
            <td>{product.productQuantity}</td>
        </tr>
    );
};

export default ProductRow;