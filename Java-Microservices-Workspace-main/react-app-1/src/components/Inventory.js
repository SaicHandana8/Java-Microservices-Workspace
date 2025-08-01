import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';

function Inventory() {
    const [products, setProducts] = useState([]);
    const [selectedProductId, setSelectedProductId] = useState("");
    const [totalQuantity, setTotalQuantity] = useState(0);
    const [totalValue, setTotalValue] = useState(0);
    const [selectedQuantity, setSelectedQuantity] = useState(0);
    const [selectedValue, setSelectedValue] = useState(0);

    const [newName, setNewName] = useState("");
    const [newPrice, setNewPrice] = useState("");
    const [newQuantity, setNewQuantity] = useState("");

    const [editFields, setEditFields] = useState({});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = () => {
        fetch('http://localhost:8085/api/products')
            .then(resp => resp.json())
            .then(res => {
                setProducts(res);
                calculateTotals(res);
            });
    };

    const calculateTotals = (data) => {
        let totalQty = 0;
        let totalVal = 0;
        data.forEach(product => {
            totalQty += product.quantityAvailable;
            totalVal += product.price * product.quantityAvailable;
        });
        setTotalQuantity(totalQty);
        setTotalValue(totalVal);
    };

    const handleRowClick = (productId) => {
        setSelectedProductId(productId);
        const selectedProduct = products.find(p => p.productId === productId);
        if (selectedProduct) {
            setSelectedQuantity(selectedProduct.quantityAvailable);
            setSelectedValue(selectedProduct.price * selectedProduct.quantityAvailable);
        } else {
            setSelectedQuantity(0);
            setSelectedValue(0);
        }
    };

    const addProduct = () => {
        fetch("http://localhost:8085/api/product", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: newName,
                price: parseFloat(newPrice),
                quantityAvailable: parseInt(newQuantity)
            })
        })
            .then(res => res.json())
            .then(newProduct => {
                alert("Product Added Successfully");
                const updatedProducts = [...products, newProduct];
                setProducts(updatedProducts);
                calculateTotals(updatedProducts);
                setNewName("");
                setNewPrice("");
                setNewQuantity("");
            });
    };

    const updateProduct = (productId) => {
        const productToUpdate = editFields[productId];
        if (!productToUpdate) return;

        fetch(`http://localhost:8085/api/product/${productId}`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: productToUpdate.name,
                price: parseFloat(productToUpdate.price),
                quantityAvailable: parseInt(productToUpdate.quantityAvailable)
            })
        })
            .then(res => res.json())
            .then(() => {
                alert("Product Updated Successfully");
                fetchData();
            });
    };

    const deleteProduct = (productId) => {
        fetch(`http://localhost:8085/api/product/${productId}`, {
            method: "DELETE"
        })
            .then(() => {
                alert("Product Deleted Successfully");
                const updatedProducts = products.filter(p => p.productId !== productId);
                setProducts(updatedProducts);
                calculateTotals(updatedProducts);
            });
    };

    const handleEditChange = (productId, field, value) => {
        setEditFields(prev => ({
            ...prev,
            [productId]: {
                ...prev[productId],
                [field]: value
            }
        }));
    };

    return (
        <div className="dashboard-container">
            <div className="navbar">
                <ul className="nav-links">
                    <li className="nav-item"><Link to="/home">🏡 Home</Link></li>
                </ul>
            </div>

            <div className="dashboard">
                <h2>Inventory Dashboard</h2>

                <div className="inventory-summary">
                    <h3>📦 Overall Inventory</h3>
                    <p><strong>Total Quantity:</strong> {totalQuantity}</p>
                    <p><strong>Total Inventory Value:</strong> ₹{totalValue.toFixed(2)}</p>
                </div>

                <div className="inventory-section">
                    <h3>📋 Product List</h3>
                    <table className="inventory-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Price (₹)</th>
                                <th>Quantity</th>
                                <th>Value (₹)</th>
                                <th>Update</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => {
                                const isEditing = editFields[product.productId] || {};
                                return (
                                    <tr
                                        key={product.productId}
                                        onClick={() => handleRowClick(product.productId)}
                                        className={selectedProductId === product.productId ? 'selected-row' : ''}
                                    >
                                        <td>
                                            <input
                                                type="text"
                                                value={isEditing.name !== undefined ? isEditing.name : product.name}
                                                onChange={(e) =>
                                                    handleEditChange(product.productId, "name", e.target.value)
                                                }
                                            />
                                        </td>
                                        <td>
                                            <input
                                                type="number"
                                                value={isEditing.price !== undefined ? isEditing.price : product.price}
                                                onChange={(e) =>
                                                    handleEditChange(product.productId, "price", e.target.value)
                                                }
                                            />
                                        </td>
                                        <td>
                                            <input
                                                type="number"
                                                value={isEditing.quantityAvailable !== undefined
                                                    ? isEditing.quantityAvailable
                                                    : product.quantityAvailable}
                                                onChange={(e) =>
                                                    handleEditChange(product.productId, "quantityAvailable", e.target.value)
                                                }
                                            />
                                        </td>
                                        <td>{(product.price * product.quantityAvailable).toFixed(2)}</td>
                                        <td>
                                            <button onClick={() => updateProduct(product.productId)}>Update</button>
                                        </td>
                                        <td>
                                            <button onClick={() => deleteProduct(product.productId)}>Delete</button>
                                        </td>
                                    </tr>
                                );
                            })}

                            {/* Add New Product Row */}
                            <tr className="add-row">
                                <td>
                                    <input
                                        type="text"
                                        placeholder="New name"
                                        value={newName}
                                        onChange={(e) => setNewName(e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        type="number"
                                        placeholder="New price"
                                        value={newPrice}
                                        onChange={(e) => setNewPrice(e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        type="number"
                                        placeholder="New quantity"
                                        value={newQuantity}
                                        onChange={(e) => setNewQuantity(e.target.value)}
                                    />
                                </td>
                                <td colSpan="3">
                                    <button onClick={addProduct}>➕ Add Product</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {selectedProductId && (
                    <div className="selected-product-info">
                        <h4>📍 Selected Product</h4>
                        <p><strong>Quantity:</strong> {selectedQuantity}</p>
                        <p><strong>Value:</strong> ₹{selectedValue.toFixed(2)}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Inventory;
