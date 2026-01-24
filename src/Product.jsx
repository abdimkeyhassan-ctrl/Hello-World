export const Product = ({ title, price, inStock, categories }) => {
    return (
        <div>
            <h3>{title}</h3>
            <p>price: {price}</p>
            <p>In stock: {inStock ? "Yes" : "No"}</p>
            <p>Categories: {categories.join(', ')}</p>

        </div>
    );
}