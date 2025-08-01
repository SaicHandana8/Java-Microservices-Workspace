import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Sales() {
    const [sales, setSales] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    const fetchSales = () => {
        fetch("http://localhost:8087/api/sales")
            .then(resp => resp.json())
            .then(data => setSales(data));
    };

    useEffect(() => {
        fetchSales();
    }, []);

    const filteredSales = sales.filter(sale =>
        (!searchTerm || sale.productName.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (!filterStatus || sale.status === filterStatus)
    );

    return (
        <div className="dashboard-container">
            <div className="navbar">
                <ul className="nav-links">
                    <li className="nav-item"><Link to="/home">🏡 Home</Link></li>
                </ul>
            </div>

            <div className="dashboard">
                <h2>Sales Management</h2>

                <div className="filter-section">
                    <h3>Search and Filter</h3>
                    <input
                        type="text"
                        placeholder="Search by product name"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                        <option value="">All Statuses</option>
                        <option value="PENDING">Pending</option>
                        <option value="COMPLETED">Completed</option>
                    </select>
                </div>

                <div className="inventory-container">
                    <table id="sales-table">
                        <thead>
                            <tr>
                                <th>Sale ID</th>
                                <th>Sale Date</th>
                                <th>Product Name</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredSales.map(sale => (
                                <tr key={sale.saleId}>
                                    <td>{sale.saleId}</td>
                                    <td>{sale.saleDate}</td>
                                    <td>{sale.productName}</td>
                                    <td>{sale.totalAmount}</td>
                                    <td>{sale.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Sales;