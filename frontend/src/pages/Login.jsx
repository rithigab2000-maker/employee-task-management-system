import { useState } from "react";
import { API } from "../api/api";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login(){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const loginUser = async (e)=>{
e.preventDefault();

try{

const res = await API.post("/token/",{
username,
password
});

localStorage.setItem("token",res.data.access);

navigate("/dashboard");

}catch{
alert("Invalid username or password");
}

};

return(

<div className="login-container">

<div className="login-box">

<h2>Employee Task System</h2>

<form onSubmit={loginUser}>

<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">Login</button>

</form>

</div>

</div>

);

}

export default Login;