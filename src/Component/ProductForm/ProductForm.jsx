import React, { useState } from 'react';

const ProductForm = ({ handleAddProduct }) => {
    const [error, setError] = useState('');
    const handleOnSubmit = (event) => {
        event.preventDefault();
        const productName = event.target.name.value;
        const productPrice = event.target.price.value;
        const productQuantity = event.target.quantity.value;
        // console.log(productName, productPrice, productQuantity)

        if (productName.length <= 0) {
            setError('Use Valid Product Name')
            console.log(productName.length)
            return;
        }
        else if (productPrice.length <= 0) {
            setError('Use Valid Product Price')
            return;
        }
        else if (productQuantity.length <= 0) {
            setError('Use Valid Product Quantity')
            return;
        }
        else {
            setError('')
        }

        const productDetails = {
            productName,
            productPrice,
            productQuantity
        }
        handleAddProduct(productDetails)
    }
    return (
        <div>
            <p>Product Form</p>
            <form onSubmit={handleOnSubmit}>
                <input type="text" name="name" id="" placeholder='Product Name' />
                <br />
                <input type="text" name="price" id="" placeholder='Product Price' />
                <br />
                <input type="text" name="quantity" id="" placeholder='Product Quantity' />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color: 'red'}}>{error}</p>
        </div>
    );
};

export default ProductForm;