import React from 'react';
export const ProductList = () => {
    const Product= [
    {
        id: 1,
        name: 'Laptop',
        price: 899.99
    }, {
        id: 2,
        name: 'Phone',
        price: 499.99
    }, {
        id: 3,
        name: 'Headphones',
        price: 199.99
    }, {
        id: 4,
        name: 'Tablet',
        price: 299.99
    }, {
        id: 5,
        name: 'Smartwatch',
        price: 149.99
    }

];
const productElements = 
                Product.filter((product) => {return product.price > 200}).map( (product) => {
                    return (
                        <div key={product.id}>
                            <h3>{product.name}</h3>
                            <p>Price: ${product.price}</p>
                        </div>
                    )
                })
    return (
        <div>
            <h2> our Products</h2>
            {productElements}
           
                
        </div>
    )
            

}