import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    fetch("http://localhost:8084/api/login", {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    .then(res => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("Invalid username or password");
      }
    })
    .then(data => {
      alert("Login successful");
      navigate("/home");
    })
    .catch(err => {
      alert(err.message);
    });
  }

  return (
    <div id="login-div">
      <img src="/OIP.png" alt="Profile Picture" id="profile-pic" />
      <h2>Login</h2>
      Username: <input type="text" onChange={e => setUsername(e.target.value)} /> <br /> <br />
      Password: <input type="password" onChange={e => setPassword(e.target.value)} /> <br /> <br />
      <button onClick={validate}>Login</button> <br /> <br />
      <Link to="/signup">Not yet Registered ?? Sign Up</Link>
    </div>
  );
}

export default Login;
