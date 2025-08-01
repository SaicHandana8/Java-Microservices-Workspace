import {useState} from 'react';
import {Link} from 'react-router-dom';

function Signup(){

    //Hooks - useState Hook 
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const save = () => {
        // alert(username + " " + password);
        fetch("http://localhost:8084/api/user",{
            method:"POST",
            headers: {'Content-Type':'application/json'},
            body:JSON.stringify({
                "username":username,
                "password":password
            })
        }).then(
            res => res.json()
        ).then(res => {
            alert("User saved Successfully");
        });
    }

    return(
        <div id="signup-div">
            <img src="/OIP.png" alt="Profile Picture" id="profile-pic" />
            <h2>Sign Up</h2>
            Username: <input type="text" onChange={(e) => setUsername(e.target.value)} /> <br /> <br />
            Password: <input type="password" onChange={(e) => setPassword(e.target.value)} /> <br /> <br />
            <button onClick={save}>Sign Up</button> <br /> <br />
            <Link to="/login">Already Registered ?? Login</Link>

        </div>
    )
}

export default Signup;