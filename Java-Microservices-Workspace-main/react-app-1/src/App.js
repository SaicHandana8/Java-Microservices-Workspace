import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import Signup from './components/Signup';
import Login from './components/Login';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Users from './components/Users';
import Products from './components/Products';
import Orders from './components/Order';
import Inventory from './components/Inventory';
import Sales from './components/Sales';
import Order1 from './components/Order1'; // new page
import SalesReport from './components/SalesReport';


// App component
function App() {
  return (
    // modify div only
  <div>
    {/* <h2>Welcome to My Web App</h2>
    <p>This is my App component in React App</p>
    <p>Welcome John</p> */}
    {/* <Signup /> */}
    {/* <Login /> */}
    {/* <Home author="Alex" volume="1" /> */}
    <Router>
        <Routes>
            <Route path="/" element={<Login />}></Route>
            <Route  path="/login" element={<Login />}></Route>
            <Route  path="/users" element={<Users />}></Route>
            <Route  path="/signup" element={<Signup />}></Route>
            <Route  path="/home" element={<Home author="Alex" volume="1"/>}></Route>
            <Route path="/products" element={<Products />} ></Route>
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/orders" element={<Orders />} ></Route>
<Route path="/sales" element={<Sales />} ></Route>
<Route path="/order1" element={<Order1 />} ></Route>
<Route path="/sales-report" element={<SalesReport />} />
        </Routes>
    </Router>
  </div>

  );
}

export default App;
