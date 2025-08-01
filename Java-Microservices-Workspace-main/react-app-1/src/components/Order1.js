import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Order1() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];

        const ordersWithStatus = storedOrders.map(order => ({
            ...order,
            status: order.status || "Pending"
        }));

        setOrders(ordersWithStatus);
    }, []);
    const handleStatusChange = (index, newStatus) => {
        const updatedOrders = [...orders];
        updatedOrders[index].status = newStatus;
        setOrders(updatedOrders);
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
    };

    return (
        <div className="order-container">
            <nav className="navbar">
                <ul className="nav-links">
                    <li className="nav-item"><Link to="/home">Home</Link></li>
                </ul>
            </nav>

            <div className="dashboard">
                <h2>Order Summary</h2>

                {orders.length === 0 ? (
                    <p>No orders placed yet.</p>
                ) : (
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Product ID</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order, index) => (
                                <tr key={index}>
                                    <td>{order.productId}</td>
                                    <td>{order.name}</td>
                                    <td>{order.price}</td>
                                    <td>
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(index, e.target.value)}>
                                            <option value="Pending">Pending</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default Order1;
