import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';

function Orders() {
    const [orders, setOrders] = useState([]);
    const [updatedProductName, setUpdatedProductName] = useState("");
    const [updatedTotalAmount, setUpdatedTotalAmount] = useState("");
    const [updatedStatus, setUpdatedStatus] = useState("");

    const [newProductName, setNewProductName] = useState("");
    const [newTotalAmount, setNewTotalAmount] = useState("");
    const [newStatus, setNewStatus] = useState("");
    const [newOrderDate, setNewOrderDate] = useState("");

    useEffect(() => {
        fetch('http://localhost:8086/api/orders')
            .then(resp => resp.json())
            .then(data => setOrders(data));
    }, []);

    const updateOrder = (id) => {
        fetch(`http://localhost:8086/api/order/${id}`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                productName: updatedProductName,
                totalAmount: parseFloat(updatedTotalAmount),
                status: updatedStatus
            })
        })
        .then(res => res.json())
        .then(() => {
            alert("Order updated");
            fetch('http://localhost:8086/api/orders')
                .then(resp => resp.json())
                .then(data => setOrders(data));
        });
    };

    const deleteOrder = (id) => {
        fetch(`http://localhost:8086/api/order/${id}`, {
            method: "DELETE"
        })
        .then(() => {
            alert("Order deleted");
            setOrders(orders.filter(o => o.orderId !== id));
        });
    };

    const addOrder = () => {
        fetch("http://localhost:8086/api/order", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                productName: newProductName,
                totalAmount: parseFloat(newTotalAmount),
                status: newStatus,
                orderDate: newOrderDate,
            })
        })
        .then(res => res.json())
        .then(res => {
            alert("Order added successfully");
            setOrders([...orders, res]);
            setNewProductName(""); setNewTotalAmount(""); setNewStatus(""); setNewOrderDate("");
        });
    };

    return (
        <div className="dashboard-container">
            <div className="navbar">
                <ul className="nav-links">
                    <li className="nav-item"><Link to="/home">🏡Home</Link></li>
                </ul>
            </div>

            <div className="dashboard">
                <h2>Order Management</h2>

                <div className="add-section">
                    <h3>Add New Order</h3>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            placeholder="Enter Product name"
                            value={newProductName}
                            onChange={(e) => setNewProductName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Order Date</label>
                        <input
                            type="date"
                            value={newOrderDate}
                            onChange={(e) => setNewOrderDate(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Total Amount</label>
                        <input
                            type="number"
                            placeholder="Enter amount"
                            value={newTotalAmount}
                            onChange={(e) => setNewTotalAmount(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <input
                            type="text"
                            placeholder="Enter Status"
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value)}
                        />
                    </div>
                    <button onClick={addOrder}>Add Order</button>
                </div>

                <br /><br />

                <div className="inventory-container">
                    <table id="products-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Order Date</th>
                                <th>Product Name</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                                <th>Update</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.orderId}>
                                    <td>{order.orderId}</td>
                                    <td>{order.orderDate}</td>
                                    <td>
                                        <input
                                            type="text"
                                            defaultValue={order.productName}
                                            onChange={e => setUpdatedProductName(e.target.value)}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            defaultValue={order.totalAmount}
                                            onChange={e => setUpdatedTotalAmount(e.target.value)}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            defaultValue={order.status}
                                            onChange={e => setUpdatedStatus(e.target.value)}
                                        />
                                    </td>
                                    <td>
                                        <button onClick={() => updateOrder(order.orderId)}>Update</button>
                                    </td>
                                    <td>
                                        <button onClick={() => deleteOrder(order.orderId)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Orders;
