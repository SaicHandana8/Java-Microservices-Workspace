import { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';

function Products() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:8085/api/products')
            .then(resp => resp.json())
            .then(res => {
                setProducts(res);
            })
            .catch(error => {
                console.error("Failed to fetch products:", error);
            });
    }, []);

    const handleOrder = (product) => {
        const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
        existingOrders.push(product);
        localStorage.setItem("orders", JSON.stringify(existingOrders));

        navigate('/order1');
    };

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <ul className="nav-links">
                    <li className="nav-item"><Link to="/home">🏠 Home</Link></li>
                </ul>
            </nav>

            <div className="dashboard">
                <h2>Product Dashboard</h2>

                <table id="products-table" className="user-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.productId}>
                                <td>{product.productId}</td>
                                <td>{product.name}</td>
                                <td>{product.price}</td>
                                <td>
                                    <button onClick={() => handleOrder(product)}>Order</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Products;
