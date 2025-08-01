import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';

function Users() {
    const [data, setResponseData] = useState([]);
    const [updatedUsername, setUpdatedUsername] = useState("");
    const [updatedPassword, setUpdatedPassword] = useState("");

    useEffect(() => {
        fetch('http://localhost:8084/api/users')
            .then(resp => resp.json())
            .then(res => setResponseData(res));
    }, []);

    const updateUser = (id) => {
        fetch(`http://localhost:8084/api/user/${id}`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: updatedUsername,
                password: updatedPassword
            })
        })
        .then(res => res.json())
        .then(() => {
            alert("User Updated Successfully");
        });
    };

    const deleteUser = (id) => {
        fetch(`http://localhost:8084/api/user/${id}`, {
            method: "DELETE",
        })
        .then(() => {
            alert("User Deleted Successfully");
        });
    };

    return (
        <div className="dashboard-container">
            <nav className="navbar">
    <ul className="nav-links">
        <li className="nav-item left"><Link to="/home">🏠 Home</Link></li>
    </ul>
</nav>

            <div className="dashboard">
                <h2 className="page-title">👥 Users Dashboard</h2>

                <table className="user-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Password</th>
                            <th>Update</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>
                                    <input
                                        type='text'
                                        defaultValue={user.username}
                                        onChange={(e) => setUpdatedUsername(e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        type='text'
                                        defaultValue={user.password}
                                        onChange={(e) => setUpdatedPassword(e.target.value)}
                                    />
                                </td>
                                <td>
                                    <button onClick={() => updateUser(user.id)}>Update</button>
                                </td>
                                <td>
                                    <button onClick={() => deleteUser(user.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Users;
