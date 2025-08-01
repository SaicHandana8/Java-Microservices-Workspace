import { Link } from 'react-router-dom';

function Home() {
  const name = "Abhinav";
  

  return (
    <div className="home-container">
      <nav className="navbar">
        <ul className="nav-links">
          <li className="nav-item active">🏡Home</li>
          <li className="nav-item"><Link to="/users">Users</Link></li>
          <li className="nav-item"><Link to="/products">Products</Link></li>
          <li className="nav-item"><Link to="/orders">Orders</Link></li>
          <li className="nav-item"><Link to="/order1">Order1</Link></li>
          <li className="nav-item"><Link to="/inventory">Inventory</Link></li>
          <li className="nav-item"><Link to="/sales">Sales</Link></li>
          <li className="nav-item"><Link to="/sales-report">📈 Sales Report</Link></li>
          <li className="nav-item">About Us</li>
          <li className="nav-item">Contact Us</li>
          <li className="nav-item logout"><Link to="/">Logout</Link></li>
       
        
        </ul>
      </nav>

      <div className="dashboard">
        <h2>Welcome, {name}!</h2>
        
      </div>
    </div>
  );
}

export default Home;
