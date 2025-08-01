import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function SalesReport() {
    const [groupedSales, setGroupedSales] = useState([]);
    const [totalSales, setTotalSales] = useState(0);
    useEffect(() => {
        const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
        const delivered = allOrders.filter(order => order.status === "Delivered");
        const grouped = {};
        delivered.forEach(order => {
            const key = order.productId;
            if (grouped[key]) {
                grouped[key].quantity += 1;
                grouped[key].totalPrice += parseFloat(order.price);
            } else {
                grouped[key] = {
                    productId: order.productId,
                    name: order.name,
                    unitPrice: parseFloat(order.price),
                    quantity: 1,
                    totalPrice: parseFloat(order.price),
                };
            }
        });
        const groupedArray = Object.values(grouped);
        setGroupedSales(groupedArray);
        const sum = groupedArray.reduce((acc, item) => acc + item.totalPrice, 0);
        setTotalSales(sum);
    }, []);
    return (
        <div className="sales-container">
            <nav className="navbar">
                <ul className="nav-links">
                    <li className="nav-item"><Link to="/home">Home</Link></li>
                </ul>
            </nav>
            <div className="dashboard">
                <h2>📊 Sales Report</h2>

                <div className="summary-box" style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
                    <strong>Total Sales:</strong> ₹{totalSales.toFixed(2)}<br />
                    <strong>Total Delivered Products:</strong> {groupedSales.length}
                </div>
                {groupedSales.length === 0 ? (
                    <p>No delivered orders found.</p>
                ) : (
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Product ID</th>
                                <th>Name</th>
                                <th>Unit Price (₹)</th>
                                <th>Quantity</th>
                                <th>Total (₹)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {groupedSales.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.productId}</td>
                                    <td>{item.name}</td>
                                    <td>{item.unitPrice.toFixed(2)}</td>
                                    <td>{item.quantity}</td>
                                    <td>{item.totalPrice.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
export default SalesReport;
